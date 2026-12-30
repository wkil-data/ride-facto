#!/usr/bin/env node
/**
 * Rapport quotidien envoyé au gérant : visites du site (pixel Meta) et publicités (hier + 7 jours + mois).
 * Demande du gérant (2026-12-16) : « un mail […] tous les jours avec les stat de visite du site, stat des pubs ».
 *
 *   node --env-file=.env scripts/rapport-quotidien.mjs          -> affiche le rapport (HTML) sans l'envoyer
 *   RAPPORT_TOKEN=… RAPPORT_DESTINATAIRE=… node scripts/rapport-quotidien.mjs envoyer
 *
 * Lancé chaque matin par .github/workflows/rapport-quotidien.yml. Envoi par public/api/rapport.php (mail du site).
 * Variables : META_ACCESS_TOKEN, META_AD_ACCOUNT_ID, et pour l'envoi RAPPORT_TOKEN, RAPPORT_DESTINATAIRE.
 */
const { META_ACCESS_TOKEN: jeton, META_AD_ACCOUNT_ID: compte, RAPPORT_TOKEN, RAPPORT_DESTINATAIRE } = process.env;
if (!jeton || !compte) throw new Error('META_ACCESS_TOKEN et META_AD_ACCOUNT_ID requis');
const PIXEL = '1114718744867928';
const BUDGET_MENSUEL = 300;

async function api(chemin, params = {}) {
  const url = new URL(`https://graph.facebook.com/v23.0/${chemin}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  const j = await (await fetch(url, { headers: { Authorization: `Bearer ${jeton}` } })).json();
  if (j.error) throw new Error(`${chemin} : ${j.error.message}`);
  return j;
}

// Dates au fuseau de Bruxelles (celui du compte publicitaire).
const jour = (d) => new Date(Date.now() + d * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' });
const hier = process.env.RAPPORT_JOUR ?? jour(-1); // RAPPORT_JOUR=AAAA-MM-JJ : rejouer un autre jour (essai)
const debutMois = `${hier.slice(0, 7)}-01`;
const minuitBruxelles = (date) => {
  const decalage = new Date(`${date}T12:00:00Z`).toLocaleString('en-US', { timeZone: 'Europe/Brussels', timeZoneName: 'shortOffset' }).match(/GMT([+-]\d+)/);
  return Math.floor(Date.parse(`${date}T00:00:00Z`) / 1000) - Number(decalage?.[1] ?? 1) * 3600;
};

/** Événements du pixel sur ride-factory.be pendant la journée d'hier (visiteurs ayant accepté les cookies). */
async function visites() {
  const debut = minuitBruxelles(hier), fin = debut + 86400;
  const lire = async (aggregation) => {
    const tranches = (await api(`${PIXEL}/stats`, { aggregation, start_time: String(debut), end_time: String(fin), limit: '100' })).data;
    const total = {};
    for (const t of tranches) for (const d of t.data) total[d.value] = (total[d.value] ?? 0) + d.count;
    return total;
  };
  const evenements = await lire('event');
  const pages = Object.entries(await lire('url'))
    .filter(([u]) => u.startsWith('https://ride-factory.be'))
    .map(([u, n]) => [u.replace('https://ride-factory.be', '') || '/', n])
    .sort((a, b) => b[1] - a[1]);
  return { vues: pages.reduce((s, [, n]) => s + n, 0), pages, contacts: evenements.Contact ?? 0, demandes: evenements.Lead ?? 0, rdv: evenements.Schedule ?? 0 };
}

async function pubs(since, until) {
  return (await api(`${compte}/insights`, {
    level: 'campaign', time_range: { since, until },
    fields: 'campaign_name,spend,reach,inline_link_clicks,actions',
  })).data;
}

// max et non somme : Meta renvoie le même événement sous plusieurs noms (offsite_conversion.fb_pixel_lead, lead…).
const action = (s, mot) => Math.max(0, ...(s.actions ?? []).filter((a) => a.action_type.includes(mot)).map((a) => Number(a.value)));
const eur = (x) => `${Number(x ?? 0).toFixed(2).replace('.', ',')} €`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function tableauPubs(titre, lignes) {
  const tot = (f) => lignes.reduce((s, l) => s + f(l), 0);
  const ligne = (nom, l) => `<tr><td>${esc(nom)}</td><td>${eur(l.spend)}</td><td>${l.reach ?? 0}</td><td>${l.inline_link_clicks ?? 0}</td><td>${action(l, 'landing_page_view')}</td><td>${action(l, 'contact')}</td><td>${action(l, 'lead')}</td><td>${action(l, 'schedule')}</td></tr>`;
  return `<h3>${titre}</h3><table><tr><th>Campagne</th><th>Dépense</th><th>Personnes</th><th>Clics</th><th>Arrivées site</th><th>Appels / WhatsApp</th><th>Demandes</th><th>Rendez-vous réservés</th></tr>
${lignes.map((l) => ligne(l.campaign_name, l)).join('\n')}
<tr><th>Total</th><th>${eur(tot((l) => Number(l.spend ?? 0)))}</th><th>–</th><th>${tot((l) => Number(l.inline_link_clicks ?? 0))}</th><th>${tot((l) => action(l, 'landing_page_view'))}</th><th>${tot((l) => action(l, 'contact'))}</th><th>${tot((l) => action(l, 'lead'))}</th><th>${tot((l) => action(l, 'schedule'))}</th></tr></table>`;
}

const [v, pHier, p7, pMois] = await Promise.all([visites(), pubs(hier, hier), pubs(jour(-7), hier), pubs(debutMois, hier)]);
const depenseMois = pMois.reduce((s, l) => s + Number(l.spend ?? 0), 0);
const dateLisible = new Date(`${hier}T12:00:00Z`).toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' });

const html = `<!doctype html><html><body style="font-family:-apple-system,Segoe UI,Arial,sans-serif;color:#1D1D1F;max-width:720px">
<style>table{border-collapse:collapse;font-size:13px;margin-bottom:8px}td,th{border:1px solid #E0E0E5;padding:6px 8px;text-align:left}th{background:#F5F5F7}h2{color:#C2410C}</style>
<h2>Ride Factory — journée du ${esc(dateLisible)}</h2>
<h3>Site ride-factory.be</h3>
<table><tr><th>Pages vues</th><th>Clics Appel / WhatsApp</th><th>Demandes envoyées</th><th>Rendez-vous réservés</th></tr>
<tr><td>${v.vues}</td><td>${v.contacts}</td><td>${v.demandes}</td><td>${v.rdv}</td></tr></table>
${v.pages.length ? `<table><tr><th>Page</th><th>Vues</th></tr>${v.pages.slice(0, 8).map(([u, n]) => `<tr><td>${esc(u)}</td><td>${n}</td></tr>`).join('')}</table>` : ''}
<p style="font-size:12px;color:#636366">Compté par le pixel Meta : seulement les visiteurs qui ont accepté les cookies publicitaires. Le nombre réel de visites est plus élevé.</p>
${tableauPubs('Publicités — hier', pHier)}
${tableauPubs('Publicités — 7 derniers jours', p7)}
<p>Dépense du mois : <b>${eur(depenseMois)}</b> sur ${BUDGET_MENSUEL} € validés.</p>
<p style="font-size:12px;color:#636366">« Arrivées site » : personnes venues d'une publicité dont la page s'est chargée. Rapport automatique, aucune réponse nécessaire.</p>
</body></html>`;

if (process.argv[2] !== 'envoyer') {
  console.log(html);
} else {
  if (!RAPPORT_TOKEN || !RAPPORT_DESTINATAIRE) throw new Error('RAPPORT_TOKEN et RAPPORT_DESTINATAIRE requis pour envoyer');
  const r = await fetch('https://ride-factory.be/api/rapport.php', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: RAPPORT_TOKEN, to: RAPPORT_DESTINATAIRE, subject: `Ride Factory — statistiques du ${dateLisible}`, html }),
  });
  const texte = await r.text();
  if (!r.ok) throw new Error(`Envoi refusé (${r.status}) : ${texte.slice(0, 200)}`);
  console.log(`Rapport du ${hier} envoyé.`);
}

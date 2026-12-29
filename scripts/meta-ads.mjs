#!/usr/bin/env node
/**
 * Publicités Meta (Facebook + Instagram) de Ride Factory, d'après business/meta-ads/campagnes.json.
 *
 *   node scripts/meta-ads.mjs creer     -> crée les campagnes absentes TOUT EN PAUSE, aligne budget, ciblage, publicités et page d'arrivée des existantes,
 *                                          met en pause celles de « enPause »
 *   node scripts/meta-ads.mjs rapport   -> résultats des 7 derniers jours par campagne (Markdown)
 *   node scripts/meta-ads.mjs pixel     -> relie le pixel du site aux publicités (suivi des visites, contacts, demandes)
 *
 * .env : META_ACCESS_TOKEN (ads_management, ads_read), META_AD_ACCOUNT_ID, META_PAGE_ID, META_IG_ID.
 * Ce script ne crée jamais rien d'actif et refuse un total par jour supérieur au budget mensuel validé / 30.
 */
import fs from 'node:fs';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const { META_ACCESS_TOKEN: jeton, META_AD_ACCOUNT_ID: compte, META_PAGE_ID: page, META_IG_ID: ig } = process.env;
if (!jeton || !compte || !page || !ig) throw new Error('META_ACCESS_TOKEN, META_AD_ACCOUNT_ID, META_PAGE_ID et META_IG_ID requis dans .env');
const plan = JSON.parse(fs.readFileSync(path.join(racine, 'business/meta-ads/campagnes.json'), 'utf8'));

const parJour = plan.campagnes.reduce((s, c) => s + c.parJour, 0);
if (parJour * 30 > plan.budgetMensuel) throw new Error(`Budget dépassé : ${parJour} €/jour × 30 > ${plan.budgetMensuel} € validés`);

async function api(chemin, params, methode = params ? 'POST' : 'GET') {
  const url = new URL(`https://graph.facebook.com/v23.0/${chemin}`);
  const corps = new URLSearchParams();
  for (const [k, v] of Object.entries(params ?? {})) corps.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  if (methode === 'GET') for (const [k, v] of corps) url.searchParams.set(k, v);
  const r = await fetch(url, { method: methode, headers: { Authorization: `Bearer ${jeton}` }, body: methode === 'GET' ? undefined : corps });
  const j = await r.json();
  if (j.error) throw new Error(`${chemin} : ${j.error.error_user_msg || j.error.message}`);
  return j;
}

/** Ciblage d'un ensemble : rayon autour de l'atelier, âge, genre et intérêts du plan. */
function ciblage(c) {
  return {
    geo_locations: { custom_locations: [{ ...plan.zone, radius: c.rayonKm, distance_unit: 'kilometer' }], location_types: ['home', 'recent'] },
    age_min: c.ageMin ?? 18,
    age_max: c.ageMax ?? 65,
    ...(c.genres && { genders: c.genres }),
    flexible_spec: [{ interests: c.interets.map(([id, name]) => ({ id, name })) }],
    // Avantage+ audience désactivée quand le plan fixe âge et genre : sinon Meta les traite comme de simples suggestions.
    targeting_automation: { advantage_audience: c.genres || c.ageMax ? 0 : 1 },
  };
}

async function creer() {
  const existantes = (await api(`${compte}/campaigns`, { fields: 'name,adsets{id}', limit: 200 }, 'GET')).data;
  // Campagnes retirées du plan : mises en pause (aucune dépense), jamais supprimées.
  for (const nom of plan.enPause ?? []) {
    const x = existantes.find((e) => e.name === nom);
    if (x) { await api(x.id, { status: 'PAUSED' }); console.log(`⏸ ${nom}`); }
  }
  for (const c of plan.campagnes) {
    // Campagne existante : budget et ciblage remis sur le plan (sans changer son état) ;
    // ses publicités sont alignées sur le plan (absentes créées en pause, retirées du plan archivées).
    const deja = existantes.find((x) => x.name === c.nom);
    if (deja) {
      const ensembleId = deja.adsets.data[0].id;
      await api(ensembleId, { name: `${c.nom} · ${c.rayonKm} km`, daily_budget: String(c.parJour * 100), targeting: ciblage(c) });
      console.log(`= ${c.nom} : ${c.parJour} €/jour, ciblage aligné sur le plan`);
      const pubs = (await api(`${ensembleId}/ads`, { fields: 'name,effective_status,creative{object_story_spec}', limit: 100 }, 'GET')).data.filter((a) => a.effective_status !== 'ARCHIVED');
      for (const a of pubs.filter((a) => !c.publicites.some((p) => p.nom === a.name))) {
        await api(a.id, { status: 'ARCHIVED' });
        console.log(`- ${c.nom} : « ${a.name} » archivée`);
      }
      // Page d'arrivée changée dans le plan : nouveau créatif sur la même publicité (état, budget et ciblage inchangés).
      for (const p of c.publicites.filter((p) => !p.instagram)) {
        const a = pubs.find((a) => a.name === p.nom);
        if (!a || (a.creative?.object_story_spec?.link_data?.link ?? '').startsWith(`${plan.lien}${p.page}?`)) continue;
        await api(a.id, { creative: { creative_id: (await creerCreatif(c, p)).id } });
        console.log(`~ ${c.nom} : « ${p.nom} » renvoie vers ${p.page}`);
      }
      for (const p of c.publicites.filter((p) => !pubs.some((a) => a.name === p.nom))) {
        await creerPublicite(c, p, ensembleId);
        console.log(`+ ${c.nom} : « ${p.nom} » créée en pause`);
      }
      continue;
    }
    const campagne = await api(`${compte}/campaigns`, {
      name: c.nom, objective: c.objectif, status: 'PAUSED', special_ad_categories: [], is_adset_budget_sharing_enabled: false,
    });
    const ensemble = await api(`${compte}/adsets`, {
      name: `${c.nom} · ${c.rayonKm} km`,
      campaign_id: campagne.id,
      status: 'PAUSED',
      daily_budget: String(c.parJour * 100),
      billing_event: 'IMPRESSIONS',
      optimization_goal: c.optimisation,
      bid_strategy: 'LOWEST_COST_WITHOUT_CAP',
      ...(c.frequenceMaxParSemaine && { frequency_control_specs: [{ event: 'IMPRESSIONS', interval_days: 7, max_frequency: c.frequenceMaxParSemaine }] }),
      ...(c.objectif === 'OUTCOME_AWARENESS' && { promoted_object: { page_id: page } }),
      targeting: ciblage(c),
      dsa_beneficiary: plan.dsa,
      dsa_payor: plan.dsa,
    });
    for (const p of c.publicites) await creerPublicite(c, p, ensemble.id);
    console.log(`+ ${c.nom} : ${c.parJour} €/jour, ${c.publicites.length} publicité(s), en pause`);
  }
}

async function creerPublicite(c, p, ensembleId) {
  const creatif = await creerCreatif(c, p);
  await api(`${compte}/ads`, { name: p.nom, adset_id: ensembleId, creative: { creative_id: creatif.id }, status: 'PAUSED', tracking_specs: suivi });
}

async function creerCreatif(c, p) {
  let creation;
  if (p.instagram) {
    creation = { name: p.nom, object_id: page, instagram_user_id: ig, source_instagram_media_id: p.instagram };
  } else {
    const octets = fs.readFileSync(path.join(racine, p.image)).toString('base64');
    const images = (await api(`${compte}/adimages`, { bytes: octets })).images;
    const lien = `${plan.lien}${p.page}?utm_source=meta&utm_medium=paid&utm_campaign=${encodeURIComponent(c.nom)}&utm_content=${encodeURIComponent(p.nom)}`;
    creation = {
      name: p.nom,
      object_story_spec: {
        page_id: page,
        instagram_user_id: ig,
        link_data: { image_hash: Object.values(images)[0].hash, link: lien, message: p.texte, name: p.titre, description: p.description, call_to_action: { type: 'LEARN_MORE', value: { link: lien } } },
      },
    };
  }
  return api(`${compte}/adcreatives`, creation);
}

/** Pixel du site (src/config/site.ts) : relie visites, appels, WhatsApp et demandes aux publicités. */
const PIXEL = '1114718744867928';
const suivi = [{ 'action.type': ['offsite_conversion'], fb_pixel: [PIXEL] }];

/** Ajoute le suivi du pixel aux publicités existantes (ne change ni budget, ni état, ni ciblage). */
async function brancherPixel() {
  const pubs = (await api(`${compte}/ads`, { fields: 'name,effective_status', limit: 200 }, 'GET')).data.filter((a) => a.effective_status !== 'ARCHIVED');
  for (const a of pubs) {
    await api(a.id, { tracking_specs: suivi });
    console.log(`pixel ✓ ${a.name}`);
  }
}

const jour = (decalage) => new Date(Date.now() + decalage * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' });

async function rapport() {
  const compteInfo = await api(compte, { fields: 'amount_spent,currency' }, 'GET');
  const campagnes = (await api(`${compte}/campaigns`, { fields: 'name,effective_status,daily_budget', limit: 200 }, 'GET')).data;
  const stats = (await api(`${compte}/insights`, {
    // last_7d de Meta exclut aujourd'hui : 7 jours glissants, aujourd'hui compris (heure de Bruxelles, celle du compte).
    level: 'campaign', time_range: { since: jour(-6), until: jour(0) },
    fields: 'campaign_name,spend,reach,impressions,frequency,inline_link_clicks,cost_per_inline_link_click,ctr,actions',
  }, 'GET')).data;
  const n = (x, d = 2) => (x == null ? '–' : Number(x).toFixed(d).replace('.', ','));
  // max et non somme : Meta renvoie le même événement sous plusieurs noms (offsite_conversion.fb_pixel_lead, lead…).
  const action = (s, mot) => Math.max(0, ...(s.actions ?? []).filter((a) => a.action_type.includes(mot)).map((a) => Number(a.value)));
  console.log(`| Campagne | État | Dépense 7 j | Personnes | Fréquence | Clics lien | Coût par clic | Arrivées sur le site | Appels / WhatsApp | Demandes |\n|---|---|---|---|---|---|---|---|---|---|`);
  for (const c of campagnes) {
    const s = stats.find((x) => x.campaign_name === c.name) ?? {};
    console.log(`| ${c.name} | ${c.effective_status} | ${n(s.spend)} € | ${s.reach ?? 0} | ${n(s.frequency)} | ${s.inline_link_clicks ?? 0} | ${n(s.cost_per_inline_link_click)} € | ${action(s, 'landing_page_view')} | ${action(s, 'contact')} | ${action(s, 'lead')} |`);
  }
  console.log(`\nDépense totale du compte depuis l'ouverture : ${n(Number(compteInfo.amount_spent) / 100)} ${compteInfo.currency}.`);
}

/** activer : uniquement sur accord écrit du gérant ; pause : toujours permis (arrête la dépense). */
async function changerEtat(etat) {
  const noms = new Set(plan.campagnes.map((c) => c.nom));
  const campagnes = (await api(`${compte}/campaigns`, { fields: 'name,adsets{id,ads{id,effective_status}}', limit: 200 }, 'GET')).data.filter((c) => noms.has(c.name));
  for (const c of campagnes) {
    for (const e of c.adsets.data) {
      for (const a of e.ads?.data ?? []) if (a.effective_status !== 'ARCHIVED') await api(a.id, { status: etat });
      await api(e.id, { status: etat });
    }
    await api(c.id, { status: etat });
    console.log(`${etat === 'ACTIVE' ? '▶' : '⏸'} ${c.name}`);
  }
}

const commande = process.argv[2];
if (commande === 'creer') await creer();
else if (commande === 'rapport') await rapport();
else if (commande === 'activer') await changerEtat('ACTIVE');
else if (commande === 'pause') await changerEtat('PAUSED');
else if (commande === 'pixel') await brancherPixel();
else console.log('Usage : node scripts/meta-ads.mjs creer|rapport|activer|pause');

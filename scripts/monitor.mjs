/** Vérifie que les pages clés de ride-factory.be répondent et contiennent le bon titre. Code 1 si problème. */
const BASE = process.env.SITE_URL || 'https://ride-factory.be';
const checks = [
  { path: '/', expect: 'Ride Factory' },
  { path: '/services', expect: 'Ride Factory' },
  { path: '/contact', expect: 'Ride Factory' },
  { path: '/blog', expect: 'Ride Factory' },
  { path: '/sitemap.xml', expect: '<urlset' },
  { path: '/robots.txt', expect: 'Sitemap' },
];
let failed = 0;
for (const c of checks) {
  const t0 = Date.now();
  try {
    const res = await fetch(BASE + c.path, { redirect: 'follow', headers: { 'user-agent': 'ride-factory-monitor' } });
    const body = await res.text();
    const ok = res.ok && body.includes(c.expect);
    if (!ok) failed++;
    console.log(`${ok ? 'OK ' : 'KO '} ${res.status} ${c.path} ${Date.now() - t0} ms`);
  } catch (e) {
    failed++;
    console.log(`KO  ---  ${c.path} ${e.message}`);
  }
}
// Le point d'entrée des formulaires doit refuser un GET (405) : preuve que PHP l'exécute.
try {
  const res = await fetch(BASE + '/api/lead.php');
  const ok = res.status === 405;
  if (!ok) failed++;
  console.log(`${ok ? 'OK ' : 'KO '} ${res.status} /api/lead.php (attendu 405)`);
} catch (e) {
  failed++;
  console.log(`KO  ---  /api/lead.php ${e.message}`);
}
process.exit(failed ? 1 : 0);

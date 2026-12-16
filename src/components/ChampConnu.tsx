import { getConnu, setConnu } from '../lib/leads';

const CHOIX = [
  'Recherche Google',
  'Google Maps',
  'Instagram',
  'Facebook',
  'Publicité Facebook ou Instagram',
  'Bouche-à-oreille',
  'Déjà client',
  'Autre',
];

/** « Comment nous avez-vous connus ? » : facultatif, envoyé avec chaque demande (src/lib/leads.ts). */
export function ChampConnu({ id }: { id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-[#636366] mb-1">
        Comment nous avez-vous connus ? (facultatif)
      </label>
      <select
        id={id}
        defaultValue={getConnu()}
        onChange={(e) => setConnu(e.target.value)}
        className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
      >
        <option value="">Choisir…</option>
        {CHOIX.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}

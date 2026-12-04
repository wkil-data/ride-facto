const STEPS = [
  { title: 'Votre demande', text: 'Formulaire, téléphone ou WhatsApp : marque, modèle, année et ce que vous constatez. Les photos aident.' },
  { title: 'Diagnostic', text: 'La moto est contrôlée à l’atelier. On cherche la cause, pas seulement le symptôme.' },
  { title: 'Devis validé', text: 'Vous recevez le détail avant toute intervention. Rien n’est fait sans votre accord.' },
  { title: 'Restitution', text: 'On vous explique ce qui a été fait et ce qu’il faudra surveiller. Les pièces remplacées vous sont montrées.' },
];

export function ProcessSection({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section aria-labelledby="process-title" className="py-20 bg-[#141413] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#FF5A00] mb-3">Comment ça se passe</p>
            <h2 id="process-title" className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight">
              La mécanique n’est pas une approximation.
            </h2>
          </div>
          <button onClick={onOpenBooking} className="self-start md:self-auto px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#141413] text-sm font-medium rounded-lg transition-colors cursor-pointer">
            Prendre rendez-vous
          </button>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-white/15 pt-5">
              <span className="font-mono text-sm text-[#FF5A00]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-heading font-bold text-lg mt-2 mb-2">{s.title}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

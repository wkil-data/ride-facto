import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../config/site';

/** Barre d'actions fixe sur mobile : appeler, WhatsApp, rendez-vous. */
export function MobileActionBar({ onOpenBooking }: { onOpenBooking: () => void }) {
  const item = 'flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium';
  return (
    <nav aria-label="Actions rapides" className="md:hidden fixed bottom-0 inset-x-0 z-[80] bg-[#1D1D1F] text-white flex border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
      <a href={`tel:${SITE.phoneE164}`} className={item}>
        <Phone className="w-5 h-5" />
        Appeler
      </a>
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className={item}>
        <MessageCircle className="w-5 h-5" />
        WhatsApp
      </a>
      <button onClick={onOpenBooking} className={`${item} bg-[#FF5A00] text-[#1D1D1F] font-semibold cursor-pointer`}>
        <CalendarCheck className="w-5 h-5" />
        Rendez-vous
      </button>
    </nav>
  );
}

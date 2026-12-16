import { useState } from 'react';
import { Navigation, CheckCircle2, ArrowLeft, AlertCircle, MessageCircle } from 'lucide-react';
import { AppointmentFormData } from '../data/types';
import { ChampConnu } from './ChampConnu';
import { submitLead, whatsappFallbackUrl, LeadPayload } from '../lib/leads';
import { SITE } from '../config/site';

interface ContactViewProps {
  onNavigateHome: () => void;
}

export function ContactView({ onNavigateHome }: ContactViewProps) {
  const [activeTab, setActiveTab] = useState<'rdv' | 'message'>('rdv');
  const [sentMessage, setSentMessage] = useState(false);
  const [messageForm, setMessageForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: "Demande d'information",
    message: '',
  });

  const [bookingData, setBookingData] = useState<AppointmentFormData>({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    motoMarque: '',
    motoModele: '',
    motoAnnee: '',
    kilometrage: '',
    heuresMoteur: '',
    typeIntervention: 'Entretien',
    description: '',
    dateSouhaitee: '',
    photos: [],
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const [sending, setSending] = useState(false);
  const [messageError, setMessageError] = useState('');
  const [fallbackUrl, setFallbackUrl] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const failMessage = (err: string) =>
    `L’envoi a échoué (${err}). Envoyez votre demande par WhatsApp ou appelez le ${SITE.phoneDisplay}.`;

  const handleMessageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setMessageError('');
    setFallbackUrl('');
    setSending(true);
    const payload: LeadPayload = {
      kind: 'message',
      nom: messageForm.name,
      telephone: messageForm.phone,
      email: messageForm.email,
      sujet: messageForm.subject,
      description: messageForm.message,
      website: honeypot,
    };
    const result = await submitLead(payload);
    setSending(false);
    if (result.ok) {
      setSentMessage(true);
    } else {
      setMessageError(failMessage(result.error));
      setFallbackUrl(whatsappFallbackUrl(payload));
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!bookingData.nom || !bookingData.telephone || !bookingData.email || !bookingData.motoMarque) {
      setBookingError('Veuillez remplir les champs obligatoires (Nom, Téléphone, Email, Marque moto).');
      return;
    }
    setBookingError('');
    setFallbackUrl('');
    setSending(true);
    const payload: LeadPayload = {
      kind: 'rendez-vous',
      nom: bookingData.nom,
      prenom: bookingData.prenom,
      telephone: bookingData.telephone,
      email: bookingData.email,
      motoMarque: bookingData.motoMarque,
      motoModele: bookingData.motoModele,
      motoAnnee: bookingData.motoAnnee,
      kilometrage: bookingData.kilometrage,
      heuresMoteur: bookingData.heuresMoteur,
      typeIntervention: bookingData.typeIntervention,
      description: bookingData.description,
      dateSouhaitee: bookingData.dateSouhaitee,
      website: honeypot,
    };
    const result = await submitLead(payload);
    setSending(false);
    if (result.ok) {
      setBookingSubmitted(true);
    } else {
      setBookingError(failMessage(result.error));
      setFallbackUrl(whatsappFallbackUrl(payload));
    }
  };

  const fallbackButton = fallbackUrl ? (
    <a
      href={fallbackUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-sm font-medium rounded-lg transition-colors"
    >
      <MessageCircle className="w-4 h-4" />
      Envoyer par WhatsApp
    </a>
  ) : null;

  const honeypotField = (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      value={honeypot}
      onChange={(e) => setHoneypot(e.target.value)}
      className="absolute -left-[9999px] w-px h-px opacity-0"
    />
  );

  const addressUrl = 'https://www.google.com/maps/dir/?api=1&destination=Petite+Rue+des+Pr%C3%A9s+1+7000+Mons+Belgique';
  const openWazeUrl = 'https://waze.com/ul?q=Petite%20Rue%20des%20Pr%C3%A9s%201%207000%20Mons';

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l’accueil</span>
          </button>
        </div>

        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
            Contact & Atelier
          </p>
          <h1
            className="fondu font-heading font-bold text-[#1D1D1F] tracking-[-0.04em] leading-[1.02] mb-6"
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.25rem)', textWrap: 'balance' }}
          >
            Prendre rendez-vous à Mons.
          </h1>
          <p className="text-base text-[#636366] leading-relaxed">
            Planifiez l’entretien de votre moto ou posez-nous directement vos questions techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Clean Atelier Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <div className="divide-y divide-[#E0E0E5] border-y border-[#E0E0E5] text-sm">
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#636366]">Adresse</span>
                <div className="text-right">
                  <div className="font-medium text-[#1D1D1F]">Petite Rue des Prés 1</div>
                  <div className="text-xs text-[#636366] mt-0.5">7000 Mons, Belgique</div>
                </div>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#636366]">Horaires</span>
                <div className="text-right">
                  <div className="font-medium text-[#1D1D1F] tabular-nums">Lun – Sam · 09:00 – 18:00</div>
                  <div className="text-xs text-[#636366] mt-0.5">Dimanche fermé</div>
                </div>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#636366]">Téléphone</span>
                <a href="tel:+32470556696" className="font-mono font-medium text-[#1D1D1F] hover:text-[#FF5A00] tabular-nums">
                  0470/55.66.96
                </a>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#636366]">Email</span>
                <a href="mailto:info@ride-factory.be" className="font-medium text-[#1D1D1F] hover:text-[#FF5A00] transition-colors">
                  info@ride-factory.be
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={addressUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E0E0E5] hover:border-[#1D1D1F] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Google Maps</span>
              </a>

              <a
                href={openWazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E0E0E5] hover:border-[#1D1D1F] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors"
              >
                <span>Waze</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#E0E0E5] rounded-2xl p-6 sm:p-10">
            {/* Segmented Mode Tabs */}
            <div className="inline-flex p-1 bg-[#E8E8ED] rounded-xl mb-8 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setActiveTab('rdv')}
                className={`flex-1 sm:flex-none px-5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'rdv'
                    ? 'bg-white text-[#1D1D1F] shadow-xs'
                    : 'text-[#636366] hover:text-[#1D1D1F]'
                }`}
              >
                Demande de rendez-vous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`flex-1 sm:flex-none px-5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'message'
                    ? 'bg-white text-[#1D1D1F] shadow-xs'
                    : 'text-[#636366] hover:text-[#1D1D1F]'
                }`}
              >
                Simple message
              </button>
            </div>

            {activeTab === 'rdv' && (
              <div>
                {bookingSubmitted ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[#C2410C] mx-auto" />
                    <h2 className="font-heading font-bold text-2xl text-[#1D1D1F]">
                      Demande transmise
                    </h2>
                    <p className="text-sm text-[#636366] max-w-md mx-auto leading-relaxed">
                      Merci <strong className="text-[#1D1D1F]">{bookingData.prenom} {bookingData.nom}</strong>. Votre demande pour votre <strong className="text-[#1D1D1F]">{bookingData.motoMarque} {bookingData.motoModele}</strong> a bien été envoyée à l’atelier. Nous vous recontactons rapidement au {bookingData.telephone}.
                    </p>
                    <div className="pt-4 flex flex-wrap justify-center gap-3">
                      <button
                        onClick={() => {
                          setBookingSubmitted(false);
                          setBookingData({
                            nom: '',
                            prenom: '',
                            telephone: '',
                            email: '',
                            motoMarque: '',
                            motoModele: '',
                            motoAnnee: '',
                            kilometrage: '',
                            heuresMoteur: '',
                            typeIntervention: 'Entretien',
                            description: '',
                            dateSouhaitee: '',
                            photos: [],
                          });
                        }}
                        className="px-4 py-2 bg-[#E8E8ED] hover:bg-[#E0E0E5] text-[#1D1D1F] text-sm font-medium rounded-lg cursor-pointer"
                      >
                        Nouvelle demande
                      </button>
                      <button
                        onClick={onNavigateHome}
                        className="px-5 py-2 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-sm font-medium rounded-lg cursor-pointer transition-colors"
                      >
                        Retour à l’accueil
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-6 relative">
                    {bookingError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{bookingError}</span>
                      </div>
                    )}
                    {bookingError && fallbackButton}
                    {honeypotField}

                    <div>
                      <h2 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                        01. Coordonnées
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          aria-label="Nom"
                        placeholder="Nom *"
                          value={bookingData.nom}
                          onChange={(e) => setBookingData({ ...bookingData, nom: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          required
                          aria-label="Prénom"
                        placeholder="Prénom *"
                          value={bookingData.prenom}
                          onChange={(e) => setBookingData({ ...bookingData, prenom: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="tel"
                          required
                          aria-label="Téléphone"
                        placeholder="Téléphone *"
                          value={bookingData.telephone}
                          onChange={(e) => setBookingData({ ...bookingData, telephone: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="email"
                          required
                          aria-label="Email"
                        placeholder="Email *"
                          value={bookingData.email}
                          onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E0E0E5]">
                      <h2 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                        02. Machine
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          required
                          aria-label="Marque"
                        placeholder="Marque *"
                          value={bookingData.motoMarque}
                          onChange={(e) => setBookingData({ ...bookingData, motoMarque: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Modèle (ex: 300 EXC)"
                        placeholder="Modèle (ex: 300 EXC)"
                          value={bookingData.motoModele}
                          onChange={(e) => setBookingData({ ...bookingData, motoModele: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="number"
                          aria-label="Année"
                        placeholder="Année"
                          value={bookingData.motoAnnee}
                          onChange={(e) => setBookingData({ ...bookingData, motoAnnee: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Kilométrage"
                        placeholder="Kilométrage"
                          value={bookingData.kilometrage}
                          onChange={(e) => setBookingData({ ...bookingData, kilometrage: e.target.value })}
                          className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Heures moteur (optionnel)"
                        placeholder="Heures moteur (optionnel)"
                          value={bookingData.heuresMoteur}
                          onChange={(e) => setBookingData({ ...bookingData, heuresMoteur: e.target.value })}
                          className="sm:col-span-2 bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E0E0E5]">
                      <h2 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                        03. Intervention souhaitée
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {(['Entretien', 'Réparation', 'Pneus', 'Diagnostic', 'Préparation', 'Autre'] as const).map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setBookingData({ ...bookingData, typeIntervention: t })}
                            className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
                              bookingData.typeIntervention === t
                                ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                                : 'bg-[#F5F5F7] text-[#636366] border-[#E0E0E5] hover:text-[#1D1D1F]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E0E0E5] space-y-4">
                      <textarea
                        rows={3}
                        aria-label="Précisez votre besoin ou les travaux souhaités"
                        placeholder="Précisez votre besoin ou les travaux souhaités..."
                        value={bookingData.description}
                        onChange={(e) => setBookingData({ ...bookingData, description: e.target.value })}
                        className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] p-3 text-sm focus:outline-none"
                      />

                      <ChampConnu id="cv-connu" />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                          <label htmlFor="cv-date" className="block text-xs text-[#636366] mb-1.5">Date souhaitée</label>
                          <input
                            id="cv-date"
                            type="date"
                            value={bookingData.dateSouhaitee}
                            onChange={(e) => setBookingData({ ...bookingData, dateSouhaitee: e.target.value })}
                            className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={sending}
                          className="w-full py-3 bg-[#FF5A00] hover:bg-[#E04E00] disabled:opacity-60 text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
                        >
                          {sending ? 'Envoi…' : 'Envoyer la demande'}
                        </button>
                        <p className="text-[11px] text-[#636366]">Vos données servent uniquement à traiter cette demande.</p>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeTab === 'message' && (
              <div>
                {sentMessage ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-[#C2410C] mx-auto" />
                    <h2 className="font-heading font-bold text-2xl text-[#1D1D1F]">
                      Message envoyé
                    </h2>
                    <p className="text-sm text-[#636366]">
                      L’atelier vous répondra dans les plus brefs délais.
                    </p>
                    <button
                      onClick={() => setSentMessage(false)}
                      className="mt-2 px-4 py-2 bg-[#E8E8ED] hover:bg-[#E0E0E5] text-[#1D1D1F] text-sm font-medium rounded-lg cursor-pointer"
                    >
                      Écrire un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleMessageSubmit} className="space-y-4 relative">
                    {messageError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{messageError}</span>
                      </div>
                    )}
                    {messageError && fallbackButton}
                    {honeypotField}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        aria-label="Votre nom"
                        placeholder="Votre nom *"
                        value={messageForm.name}
                        onChange={(e) => setMessageForm({ ...messageForm, name: e.target.value })}
                        className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                      />
                      <input
                        type="tel"
                        aria-label="Téléphone"
                        placeholder="Téléphone"
                        value={messageForm.phone}
                        onChange={(e) => setMessageForm({ ...messageForm, phone: e.target.value })}
                        className="bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                      />
                    </div>

                    <input
                      type="email"
                      required
                      aria-label="Email"
                        placeholder="Email *"
                      value={messageForm.email}
                      onChange={(e) => setMessageForm({ ...messageForm, email: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />

                    <textarea
                      rows={4}
                      required
                      aria-label="Votre question"
                        placeholder="Votre question..."
                      value={messageForm.message}
                      onChange={(e) => setMessageForm({ ...messageForm, message: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] p-3.5 text-sm focus:outline-none"
                    />

                    <ChampConnu id="cv-connu-message" />

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-3 bg-[#FF5A00] hover:bg-[#E04E00] disabled:opacity-60 text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      {sending ? 'Envoi…' : 'Envoyer le message'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

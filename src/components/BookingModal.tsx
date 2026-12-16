import { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Upload, MessageCircle } from 'lucide-react';
import { AppointmentFormData } from '../data/types';
import { ChampConnu } from './ChampConnu';
import { submitLead, filterPhotos, whatsappFallbackUrl, LeadPayload } from '../lib/leads';
import { SITE } from '../config/site';
import { BIKE_BRANDS, BIKE_CATALOG } from '../data/bikeCatalog';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export function BookingModal({ isOpen, onClose, preselectedService }: BookingModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    motoMarque: '',
    motoModele: '',
    motoAnnee: '',
    kilometrage: '',
    heuresMoteur: '',
    typeIntervention: (preselectedService?.includes('PNEU') || preselectedService?.includes('Pneu')
      ? 'Pneus'
      : preselectedService?.includes('PRÉPAR') || preselectedService?.includes('Prépar')
      ? 'Préparation'
      : preselectedService?.includes('RÉPAR') || preselectedService?.includes('Répar')
      ? 'Réparation'
      : 'Entretien') as any,
    description: '',
    dateSouhaitee: '',
    photos: [],
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState('');
  const [reference, setReference] = useState('');
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!formData.nom || !formData.telephone || !formData.email || !formData.motoMarque) {
      setErrorMsg('Veuillez remplir les champs obligatoires (Nom, Téléphone, Email, Marque moto).');
      return;
    }
    setErrorMsg('');
    setFallbackUrl('');
    setSending(true);
    const payload: LeadPayload = {
      kind: 'rendez-vous',
      nom: formData.nom,
      prenom: formData.prenom,
      telephone: formData.telephone,
      email: formData.email,
      motoMarque: formData.motoMarque,
      motoModele: formData.motoModele,
      motoAnnee: formData.motoAnnee,
      kilometrage: formData.kilometrage,
      heuresMoteur: formData.heuresMoteur,
      typeIntervention: preselectedService
        ? `${formData.typeIntervention} — ${preselectedService}`
        : formData.typeIntervention,
      description: formData.description,
      dateSouhaitee: formData.dateSouhaitee,
      website: honeypot,
    };
    const result = await submitLead(payload, photoFiles);
    setSending(false);
    if (result.ok) {
      setReference(result.reference);
      setSubmitted(true);
    } else {
      setErrorMsg(
        `La demande n’a pas pu être envoyée (${result.error}). Envoyez-la en un clic par WhatsApp ou appelez le ${SITE.phoneDisplay}.`
      );
      setFallbackUrl(whatsappFallbackUrl(payload));
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const { kept, rejected } = filterPhotos([...photoFiles, ...Array.from(e.target.files)]);
      setPhotoFiles(kept);
      setFormData((prev) => ({ ...prev, photos: kept.map((f) => f.name) }));
      if (rejected.length) {
        setErrorMsg(`Photos ignorées (5 images de 8 Mo maximum) : ${rejected.join(', ')}`);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-xs overflow-y-auto p-3 sm:p-6 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative bg-white border border-[#E0E0E5] rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Clean Sticky Header */}
        <div className="shrink-0 border-b border-[#E0E0E5] px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#C2410C]">Ride Factory · Mons</p>
            <h2 className="font-heading font-bold text-lg text-[#1D1D1F]">
              Prendre rendez-vous
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#636366] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] rounded-lg transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 overscroll-contain">
          {submitted ? (
            <div className="py-6 text-center space-y-5">
              <CheckCircle2 className="w-10 h-10 text-[#C2410C] mx-auto" />

              <div>
                <h3 className="font-heading font-bold text-2xl text-[#1D1D1F]">
                  Votre demande est envoyée
                </h3>
                <p className="text-sm text-[#636366] max-w-md mx-auto mt-2 leading-relaxed">
                  Merci <strong className="text-[#1D1D1F]">{formData.prenom} {formData.nom}</strong>. Nous examinons votre demande pour votre <strong className="text-[#1D1D1F]">{formData.motoMarque} {formData.motoModele}</strong> et vous recontactons rapidement au <strong className="text-[#1D1D1F]">{formData.telephone}</strong>.
                </p>
              </div>

              <div className="bg-[#F5F5F7] border border-[#E0E0E5] rounded-xl p-4 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#636366]">Référence</span>
                  <span className="font-mono font-semibold text-[#1D1D1F]">{reference || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#636366]">Intervention</span>
                  <span className="font-medium text-[#C2410C]">{formData.typeIntervention}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#636366]">Date souhaitée</span>
                  <span className="text-[#1D1D1F]">{formData.dateSouhaitee || 'Dès que possible'}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form id="booking-modal-form" onSubmit={handleSubmit} className="space-y-7">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {fallbackUrl && (
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Envoyer ma demande par WhatsApp
                </a>
              )}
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

              <datalist id="rf-brands">
                {BIKE_BRANDS.map((b) => <option key={b} value={b} />)}
              </datalist>
              <datalist id="rf-models">
                {(BIKE_CATALOG[Object.keys(BIKE_CATALOG).find((k) => k.toLowerCase() === formData.motoMarque.trim().toLowerCase()) ?? ''] ?? []).map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>

              {/* Coordonnées */}
              <div>
                <h3 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                  01. Coordonnées
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="bm-1" className="block text-xs text-[#636366] mb-1">Nom *</label>
                    <input
                      id="bm-1"
                      type="text"
                      required
                      placeholder="Dupont"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-2" className="block text-xs text-[#636366] mb-1">Prénom *</label>
                    <input
                      id="bm-2"
                      type="text"
                      required
                      placeholder="Thomas"
                      value={formData.prenom}
                      onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-3" className="block text-xs text-[#636366] mb-1">Téléphone *</label>
                    <input
                      id="bm-3"
                      type="tel"
                      required
                      placeholder="+32 470 00 00 00"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-4" className="block text-xs text-[#636366] mb-1">Email *</label>
                    <input
                      id="bm-4"
                      type="email"
                      required
                      placeholder="contact@exemple.be"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Moto */}
              <div className="pt-5 border-t border-[#E0E0E5]">
                <h3 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                  02. Votre moto
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="bm-5" className="block text-xs text-[#636366] mb-1">Marque *</label>
                    <input
                      id="bm-5"
                      list="rf-brands"
                      autoComplete="off"
                      type="text"
                      required
                      placeholder="KTM, Husqvarna..."
                      value={formData.motoMarque}
                      onChange={(e) => setFormData({ ...formData, motoMarque: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-6" className="block text-xs text-[#636366] mb-1">Modèle</label>
                    <input
                      id="bm-6"
                      list="rf-models"
                      autoComplete="off"
                      type="text"
                      placeholder="300 EXC, Ténéré..."
                      value={formData.motoModele}
                      onChange={(e) => setFormData({ ...formData, motoModele: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-7" className="block text-xs text-[#636366] mb-1">Année</label>
                    <input
                      id="bm-7"
                      type="number"
                      placeholder="2023"
                      min="1970"
                      max="2027"
                      value={formData.motoAnnee}
                      onChange={(e) => setFormData({ ...formData, motoAnnee: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bm-8" className="block text-xs text-[#636366] mb-1">Kilométrage</label>
                    <input
                      id="bm-8"
                      type="text"
                      placeholder="4 500 km"
                      value={formData.kilometrage}
                      onChange={(e) => setFormData({ ...formData, kilometrage: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bm-9" className="block text-xs text-[#636366] mb-1">Heures moteur (optionnel)</label>
                    <input
                      id="bm-9"
                      type="text"
                      placeholder="35 h"
                      value={formData.heuresMoteur}
                      onChange={(e) => setFormData({ ...formData, heuresMoteur: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Type intervention */}
              <div className="pt-5 border-t border-[#E0E0E5]">
                <h3 className="text-xs font-semibold text-[#1D1D1F] mb-3">
                  03. Intervention souhaitée
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['Entretien', 'Réparation', 'Pneus', 'Diagnostic', 'Préparation', 'Autre'] as const).map((type) => {
                    const isSelected = formData.typeIntervention === type;
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setFormData({ ...formData, typeIntervention: type })}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                            : 'bg-[#F5F5F7] text-[#636366] border-[#E0E0E5] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description & Date & Photos */}
              <div className="pt-5 border-t border-[#E0E0E5] space-y-4">
                <div>
                  <label htmlFor="bm-10" className="block text-xs text-[#636366] mb-1">Détails ou symptômes</label>
                  <textarea
                    id="bm-10"
                    rows={3}
                    placeholder="Précisez les travaux souhaités, accessoires ou pneus..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] p-3 text-sm focus:outline-none"
                  />
                </div>

                <ChampConnu id="bm-connu" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bm-11" className="block text-xs text-[#636366] mb-1">Date souhaitée</label>
                    <input
                      id="bm-11"
                      type="date"
                      value={formData.dateSouhaitee}
                      onChange={(e) => setFormData({ ...formData, dateSouhaitee: e.target.value })}
                      className="w-full bg-[#F5F5F7] border border-[#E0E0E5] focus:border-[#FF5A00] rounded-lg text-[#1D1D1F] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs text-[#636366] mb-1">Photos (optionnel, 5 max)</span>
                    <label className="flex items-center gap-2 px-3.5 py-2.5 bg-[#F5F5F7] border border-dashed border-[#D2D2D7] hover:border-[#FF5A00] rounded-lg cursor-pointer text-xs text-[#636366] transition-colors">
                      <Upload className="w-4 h-4 text-[#C2410C]" />
                      <span>{formData.photos.length > 0 ? `${formData.photos.length} photo(s)` : 'Ajouter des photos'}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {formData.photos.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-xs text-[#636366]">
                    {formData.photos.map((name, i) => (
                      <span key={i} className="bg-[#E8E8ED] px-2.5 py-1 rounded text-[11px] text-[#1D1D1F]">
                        {name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer CTA */}
        {!submitted && (
          <div className="shrink-0 bg-[#F5F5F7] border-t border-[#E0E0E5] px-6 py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-[#636366] hover:text-[#1D1D1F] cursor-pointer"
            >
              Annuler
            </button>

            <p className="hidden sm:block text-[11px] text-[#636366] max-w-[14rem] leading-snug">
              Vos données servent uniquement à traiter cette demande.
            </p>
            <button
              type="submit"
              form="booking-modal-form"
              disabled={sending}
              className="px-6 py-2.5 bg-[#FF5A00] hover:bg-[#E04E00] disabled:opacity-60 text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              {sending ? 'Envoi…' : 'Envoyer la demande'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

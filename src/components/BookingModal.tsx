import React, { useState, useEffect } from 'react';
import { CheckCircle2, ExternalLink, Loader2, X } from 'lucide-react';
import { BXO_CONTACT } from '../data/bxoData';
import { BxoIconMark } from './BeeLogo';
import { WhatsAppIcon } from './SocialIcons';

export interface BookingModalContext {
  mode: 'trial' | 'slot' | 'plan';
  title: string;
  discipline?: string;
  day?: string;
  time?: string;
  coach?: string;
  planName?: string;
}

interface BookingModalProps {
  context: BookingModalContext | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ context, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    confirmationCode: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    setError(null);
    setSuccessData(null);
  }, [context]);

  if (!context) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: context.mode,
          name,
          phone,
          email,
          discipline: context.discipline || 'Box',
          preferredDay: context.day || 'Por coordinar',
          preferredTime: context.time || 'Por coordinar',
          planName: context.planName || null,
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || 'No pudimos completar tu solicitud. Inténtalo nuevamente.');
      } else {
        setSuccessData({
          confirmationCode: data.confirmationCode,
          message: data.message,
        });
      }
    } catch {
      setError('No pudimos conectar con el servidor. Puedes reservar directo por WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden border border-[#141413]/15">
        <div className="px-6 py-4 border-b border-[#141413]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <BxoIconMark className="w-5 h-5" />
            <h3
              id="booking-modal-title"
              className="font-display text-lg font-bold text-[#141413] truncate"
            >
              {context.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="p-2 rounded-lg text-[#5C5B57] hover:text-[#141413] hover:bg-[#EFECE3] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {successData ? (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Solicitud confirmada · {successData.confirmationCode}</span>
              </div>
              <p className="text-sm text-[#141413] leading-relaxed">{successData.message}</p>

              <div className="bg-[#F8F7F3] border border-[#141413]/10 rounded-xl p-4 text-xs text-[#5C5B57] space-y-1">
                <p>
                  <strong className="text-[#141413]">Sede:</strong> {BXO_CONTACT.address} (con
                  estacionamiento)
                </p>
                {context.day && context.time && (
                  <p>
                    <strong className="text-[#141413]">Bloque:</strong> {context.day} a las{' '}
                    {context.time} hrs
                    {context.coach ? ` con Profe ${context.coach}` : ''}
                  </p>
                )}
                {context.planName && (
                  <p>
                    <strong className="text-[#141413]">Plan seleccionado:</strong>{' '}
                    {context.planName}
                  </p>
                )}
                <p>
                  <strong className="text-[#141413]">Importante:</strong> Para tu prueba no
                  necesitas guantes; te los prestamos al llegar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BXO_CONTACT.boxmagicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141413] text-white text-xs font-semibold hover:bg-[#2c2c2a]"
                >
                  Ir a BoxMagic
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BXO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Escribir por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto px-4 py-2.5 rounded-xl border border-[#141413]/15 text-xs font-semibold text-[#141413] hover:bg-[#F8F7F3] cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {(context.day || context.planName || context.discipline) && (
                <div className="bg-[#F8F7F3] border border-[#141413]/10 rounded-xl p-3.5 text-xs text-[#5C5B57] space-y-1">
                  {context.discipline && (
                    <p>
                      <span className="text-[#141413] font-semibold">Clase:</span>{' '}
                      {context.discipline}
                    </p>
                  )}
                  {context.day && context.time && (
                    <p>
                      <span className="text-[#141413] font-semibold">Horario:</span> {context.day}{' '}
                      · {context.time} hrs{context.coach ? ` (Profe ${context.coach})` : ''}
                    </p>
                  )}
                  {context.planName && (
                    <p>
                      <span className="text-[#141413] font-semibold">Plan:</span> {context.planName}{' '}
                      · Sin matrícula ($0)
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  Nombre completo
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre y apellido"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-[#141413]/15 rounded-xl text-[#141413]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold text-[#141413] mb-1.5"
                  >
                    WhatsApp / Teléfono
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+56 9 1234 5678"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-[#141413]/15 rounded-xl text-[#141413]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold text-[#141413] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.cl"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-[#141413]/15 rounded-xl text-[#141413]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  ¿Alguna pregunta o detalle? (opcional)
                </label>
                <input
                  id="modal-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Nunca he boxeado / voy con mi hijo / quiero link de pago"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-[#141413]/15 rounded-xl text-[#141413]"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#F4B400] hover:bg-[#DDA300] disabled:opacity-60 text-[#141413] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Confirmando...
                    </>
                  ) : context.mode === 'plan' ? (
                    'Solicitar enlace de pago y activación'
                  ) : (
                    'Confirmar mi reserva'
                  )}
                </button>
                <a
                  href={BXO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl border border-[#141413]/15 hover:bg-[#F8F7F3] text-[#141413] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-700" />
                  Por WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

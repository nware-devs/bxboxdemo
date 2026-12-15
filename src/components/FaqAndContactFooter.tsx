import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Minus,
  Plus,
} from 'lucide-react';
import { BXO_CONTACT, FAQ_ITEMS } from '../data/bxoData';
import { BxoOfficialLogo } from './BeeLogo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { FooterSocialButtons } from './FooterSocialButtons';
import { Reveal } from './Reveal';
import { PageBanner } from './PageBanner';
import type { PageRoute } from './Navbar';

interface FaqAndContactFooterProps {
  onBookTrial: () => void;
  onNavigate?: (route: PageRoute) => void;
  footerOnly?: boolean;
  contactStandalone?: boolean;
}

export const FaqAndContactFooter: React.FC<FaqAndContactFooterProps> = ({
  onBookTrial,
  onNavigate,
  footerOnly = false,
  contactStandalone = false,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Inline Free Trial / Inquiry Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Primera clase de prueba gratis');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    code: string;
    message: string;
  } | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'clase-gratis',
          name,
          phone,
          email,
          discipline: topic,
          notes: message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || 'Revisa tus datos e intenta nuevamente.');
      } else {
        setConfirmation({
          code: data.confirmationCode,
          message: data.message,
        });
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Error de conexión. También puedes escribirnos por WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contactStandalone && onNavigate && (
        <PageBanner
          eyebrow="San Lucas 230, Lo Barnechea"
          title="Contacto"
          subtitle="Tu primera clase es gratis y te prestamos guantes y vendas. Escríbenos o agenda directo."
          onBackHome={() => onNavigate('home')}
        />
      )}

      {!footerOnly && (
        <>
          {/* Preguntas Frecuentes (#faq) on Warm Stone Canvas */}
          {!contactStandalone && (
            <section
              id="faq"
              className="bg-[#F5F4F0] py-[var(--space-2)] px-[var(--space-1)] border-b border-[#141413]/10"
            >
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
                  <h2 className="m-text-3 text-[#141413]">Preguntas</h2>
                  <p className="mt-4 m-text-5 text-[#5C5B57] max-w-sm">
                    ¿Nunca has boxeado? ¡No importa! En BXO puedes comenzar desde cero. Aquí
                    resolvemos todas tus dudas.
                  </p>
                </Reveal>

                <div className="lg:col-span-7 divide-y divide-[#141413]/15 border-t border-b border-[#141413]/15">
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="onda-faq-item"
                        data-open={isOpen ? 'true' : 'false'}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          className="w-full py-5 flex items-center justify-between gap-5 text-left cursor-pointer group"
                        >
                          <span className="m-text-7 text-[#141413] group-hover:text-[#C99712] transition-colors">
                            {item.question}
                          </span>
                          <span className="text-[#141413] shrink-0" aria-hidden="true">
                            {isOpen ? (
                              <Minus className="w-5 h-5" />
                            ) : (
                              <Plus className="w-5 h-5" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="pb-6 pr-10 text-sm sm:text-base text-[#5C5B57] leading-relaxed max-w-2xl apple-list-in">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Hablemos (#contacto) on Crisp White with Refined Stone/Obsidian Contrast */}
          <section
            id="contacto"
            className="bg-white text-[#141413] py-[var(--space-2)] px-[var(--space-1)]"
          >
            <div className="max-w-7xl mx-auto">
              {!contactStandalone && (
                <Reveal>
                  <h2 className="m-text-2 text-[#141413]">Hablemos</h2>
                </Reveal>
              )}

              <div
                className={`${
                  contactStandalone ? '' : 'mt-10 lg:mt-14'
                } grid grid-cols-1 lg:grid-cols-12 gap-10 items-start`}
              >
                {/* Left: Direct Contact, Parking, Synchronized Hours & Google Maps */}
                <Reveal delay={0.04} immediate={contactStandalone} className="lg:col-span-6 space-y-6">
                  <p className="m-text-5 text-[#5C5B57] max-w-lg">
                    Tu primera clase es gratis y te prestamos guantes y vendas. Ven a conocernos a{' '}
                    <strong className="text-[#141413]">{BXO_CONTACT.address}</strong> (
                    {BXO_CONTACT.sector}).
                  </p>

                  <a
                    href={`mailto:${BXO_CONTACT.email}`}
                    className="inline-block font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141413] underline underline-offset-8 decoration-2 decoration-[#F4B400] hover:text-[#5C5B57] transition-colors"
                  >
                    {BXO_CONTACT.email}
                  </a>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm">
                    <div>
                      <dt className="font-display font-bold text-[#141413] mb-1 inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#C99712] shrink-0" />
                        <span>Sede Lo Barnechea</span>
                      </dt>
                      <dd className="text-[#5C5B57]">
                        {BXO_CONTACT.address}
                        <br />
                        {BXO_CONTACT.sector}
                        <br />
                        <span className="font-semibold text-[#141413]">
                          Estacionamiento disponible
                        </span>
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display font-bold text-[#141413] mb-1">
                        Horarios generales
                      </dt>
                      <dd className="text-[#5C5B57] tabular-nums space-y-0.5">
                        {BXO_CONTACT.hours.map((h) => (
                          <p key={h.days}>
                            {h.days}: {h.hours}
                          </p>
                        ))}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display font-bold text-[#141413] mb-1">
                        WhatsApp y teléfono
                      </dt>
                      <dd>
                        <a
                          href={BXO_CONTACT.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-[#141413] hover:text-[#C99712] inline-flex items-center gap-2.5 transition-colors"
                        >
                          <WhatsAppIcon className="w-5 h-5 text-[#141413] shrink-0" />
                          {BXO_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display font-bold text-[#141413] mb-1">Instagram</dt>
                      <dd>
                        <a
                          href={BXO_CONTACT.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#141413] hover:text-[#C99712] inline-flex items-center gap-2.5 transition-colors"
                        >
                          <InstagramIcon className="w-5 h-5 text-[#141413] shrink-0" />
                          {BXO_CONTACT.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </dl>

                  {/* Embedded Interactive Map */}
                  <div className="rounded-2xl overflow-hidden border border-[#141413]/12 bg-[#F5F4F0] shadow-xs">
                    <div className="px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-[#141413] border-b border-[#141413]/10">
                      <span>Mapa · San Lucas 230, Lo Barnechea</span>
                      <a
                        href={BXO_CONTACT.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#C99712] transition-colors"
                      >
                        Abrir en Google Maps
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <iframe
                      title="Mapa BXO Boxing San Lucas 230 Lo Barnechea"
                      src="https://www.google.com/maps?q=San+Lucas+230,+Lo+Barnechea,+Chile&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-56 border-0"
                    />
                  </div>
                </Reveal>

                {/* Right: Refined Stone Contact & Free Trial Booking Form */}
                <Reveal
                  delay={0.08}
                  immediate={contactStandalone}
                  className="lg:col-span-6 m-surface border border-[#141413]/10 p-6 sm:p-10 shadow-[0_14px_38px_rgba(0,0,0,0.04)]"
                >
                  {confirmation ? (
                    <div className="py-6 space-y-4 apple-panel-in">
                      <div className="inline-flex items-center gap-2 text-[#8A6D1D] font-bold text-sm">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>Reserva registrada · {confirmation.code}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#141413]">
                        ¡Te esperamos en San Lucas 230!
                      </h3>
                      <p className="text-sm text-[#5C5B57] leading-relaxed">
                        {confirmation.message}
                      </p>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <a
                          href={BXO_CONTACT.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="m-btn"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>Confirmar por WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setConfirmation(null)}
                          className="m-btn-2"
                        >
                          <span>Nueva consulta</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-5">
                      <div>
                        <h3 className="m-text-4 text-[#141413]">Agenda tu clase gratis</h3>
                        <p className="text-sm text-[#5C5B57] mt-1">
                          Déjanos tus datos y coordinamos tu primera sesión o resolvemos tus dudas.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="text-xs font-semibold text-[#5C5B57]">Nombre</span>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Tu nombre"
                            className="m-field"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-[#5C5B57]">WhatsApp</span>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+56 9 1234 5678"
                            className="m-field"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="text-xs font-semibold text-[#5C5B57]">Correo</span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@correo.cl"
                            className="m-field"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-[#5C5B57]">
                            ¿Qué te interesa?
                          </span>
                          <select
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="m-field bg-transparent"
                          >
                            <option>Primera clase de prueba gratis</option>
                            <option>Box (principiantes / todos)</option>
                            <option>Técnica de Box</option>
                            <option>Entrenamiento Funcional y Pesas</option>
                            <option>Box Niños y Adolescentes</option>
                            <option>Planes o Clases Personalizadas</option>
                          </select>
                        </label>
                      </div>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#5C5B57]">
                          Horario preferido o consulta
                        </span>
                        <textarea
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Cuéntanos qué horario te acomoda o si vienes desde cero..."
                          className="m-field resize-y"
                        />
                      </label>

                      {error && (
                        <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                          {error}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={loading}
                          className="m-btn group disabled:opacity-60"
                        >
                          <span className="inline-flex items-center gap-2">
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            <span>{loading ? 'Enviando...' : 'Sí, quiero mi clase gratis'}</span>
                            {!loading && (
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            )}
                          </span>
                        </button>
                        <a
                          href={BXO_CONTACT.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="m-btn-2"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>Hablar por WhatsApp</span>
                        </a>
                      </div>
                    </form>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer compacto, logo proporcionado y redes monocromo */}
      <footer className="bg-[#141413] text-white pt-12 sm:pt-16 pb-20 md:pb-8 px-[var(--space-1)] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Compact Closing Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 pb-10 border-b border-white/15">
            <div className="flex items-center gap-5">
              <BxoOfficialLogo className="h-11 sm:h-12 w-auto" sizes="180px" />
              <p className="hidden sm:block font-display text-lg font-bold text-white/90">
                BXO es más que boxeo
              </p>
            </div>

            <button type="button" onClick={onBookTrial} className="m-btn group">
              <span>Ven a probar tu primera clase gratis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Footer Grid with Synchronized Hours & Monochrome Gym Icons */}
          <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-white mb-2">BXO Boxing</h3>
                <p className="text-xs text-[#b8b5ad] leading-relaxed max-w-xs">
                  Academia y comunidad deportiva para todos los niveles en San Lucas 230, Lo
                  Barnechea.
                </p>
              </div>
              <FooterSocialButtons />
            </div>

            <div>
              <h3 className="font-display font-bold text-white mb-3">Navegación</h3>
              <ul className="space-y-1.5 text-xs text-[#b8b5ad]">
                {[
                  { route: 'nosotros' as PageRoute, path: '/nosotros', label: 'Nosotros y Cristián' },
                  { route: 'clases' as PageRoute, path: '/clases', label: 'Nuestras clases' },
                  { route: 'horarios' as PageRoute, path: '/horarios', label: 'Horarios y reservas' },
                  { route: 'planes' as PageRoute, path: '/planes', label: 'Planes y precios' },
                  { route: 'comunidad' as PageRoute, path: '/comunidad', label: 'Comunidad y reseñas' },
                  { route: 'contacto' as PageRoute, path: '/contacto', label: 'Contacto y mapa' },
                ].map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(link.route);
                        }
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-white mb-3">Horarios generales</h3>
              <ul className="space-y-1.5 text-xs text-[#b8b5ad] tabular-nums">
                {BXO_CONTACT.hours.map((h) => (
                  <li key={h.days}>
                    <span className="text-white">{h.days}:</span> {h.hours}
                  </li>
                ))}
              </ul>
              <a
                href={BXO_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#b8b5ad] hover:text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                <span>{BXO_CONTACT.address} · Estacionamiento</span>
              </a>
            </div>

            <div>
              <h3 className="font-display font-bold text-white mb-3">Contacto</h3>
              <ul className="space-y-3 text-sm text-[#b8b5ad]">
                <li>
                  <a
                    href={BXO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#F4B400] shrink-0" />
                    <span>{BXO_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BXO_CONTACT.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#F4B400] shrink-0" />
                    <span>{BXO_CONTACT.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BXO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <InstagramIcon className="w-5 h-5 text-[#F4B400] shrink-0" />
                    <span>{BXO_CONTACT.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#b8b5ad]">
            <p>© {new Date().getFullYear()} BXO Boxing · Lo Barnechea, Santiago.</p>
            <p>Sin matrícula · Reservas vía BoxMagic.</p>
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.05] text-center">
            <p className="text-[11px] text-[#7A7770] tracking-wide">
              Desarrollado por nware - Sitio demo
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

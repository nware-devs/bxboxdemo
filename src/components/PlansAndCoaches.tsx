import React, { useState } from 'react';
import { ArrowRight, Check, CreditCard, Info, X } from 'lucide-react';
import { BXO_IMAGES, PLANS, PlanItem } from '../data/bxoData';
import { Reveal } from './Reveal';
import { PageBanner } from './PageBanner';

interface PlansAndCoachesProps {
  onSelectPlan: (planName: string) => void;
  onBookTrial: (preset?: string) => void;
  standalone?: boolean;
  onBackHome?: () => void;
}

const TRIAL_STEPS = [
  {
    number: '01',
    title: 'Reserva en 1 minuto, sin experiencia',
    text: 'Elige tu día en el calendario o agenda tu clase gratis. La mayoría de nuestros alumnos partió completamente desde cero.',
  },
  {
    number: '02',
    title: 'Llega con ropa cómoda y agua',
    text: 'No necesitas comprar nada para probar: en BXO te prestamos guantes y vendas limpias en recepción.',
  },
  {
    number: '03',
    title: 'Entrena 60 minutos a tu ritmo',
    text: 'Los profesores te enseñan la guardia, los golpes básicos y el saco paso a paso, sin presiones ni gritos.',
  },
  {
    number: '04',
    title: 'Quédate por la comunidad',
    text: 'Después de probar, eliges tu plan sin matrícula y gestionas tus reservas o cancelaciones directo en BoxMagic.',
  },
];

export const PlansAndCoaches: React.FC<PlansAndCoachesProps> = ({
  onSelectPlan,
  onBookTrial,
  standalone = false,
  onBackHome,
}) => {
  const [detailPlan, setDetailPlan] = useState<PlanItem | null>(null);

  return (
    <>
      {standalone && onBackHome && (
        <PageBanner
          eyebrow="Sin matrícula ($0) · Sala de pesas incluida"
          title="Planes"
          subtitle="Todos los planes regulares incluyen acceso libre a clases grupales y zona libre de pesas en San Lucas 230."
          onBackHome={onBackHome}
          actions={
            <button
              type="button"
              onClick={() => onBookTrial('Primera clase gratis')}
              className="m-btn group"
            >
              <span>Probar primera clase gratis · $0</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </button>
          }
        />
      )}

      {/* Planes y Precios */}
      <section
        id="planes"
        className="bg-[#F5F4F0] py-[var(--space-2)] px-[var(--space-1)] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto">
          <Reveal
            immediate={standalone}
            className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-14"
          >
            {!standalone ? (
              <div>
                <h2 className="m-text-3 text-[#141413]">Planes y precios</h2>
                <p className="mt-3 m-text-5 text-[#5C5B57] max-w-2xl">
                  Todos los planes regulares incluyen acceso libre a clases grupales y zona libre de
                  pesas. <strong className="text-[#141413]">SIN MATRÍCULA ($0).</strong>
                </p>
              </div>
            ) : (
              <div>
                <h2 className="m-text-4 text-[#141413]">Elige tu formato de entrenamiento</h2>
                <p className="mt-2 text-sm text-[#5C5B57]">
                  Comienza con tu clase gratis o activa tu plan trimestral, semestral o anual.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#141413]/10 shadow-xs flex items-center justify-between gap-5">
                <div>
                  <p className="text-xs text-[#5C5B57]">Primera clase · Guantes prestados</p>
                  <span className="font-display text-2xl font-extrabold text-[#141413]">
                    Gratis ($0)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookTrial('Primera clase gratis')}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-b from-[#F7BE1C] to-[#E5A400] hover:from-[#FFD147] hover:to-[#EDA900] text-[#141413] text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer shrink-0 group"
                >
                  <span>Quiero probar gratis</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
              <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#141413]/10 shadow-xs flex items-center justify-between gap-5">
                <div>
                  <p className="text-xs text-[#5C5B57]">Pase diario (1 clase + gym)</p>
                  <span className="font-display text-2xl font-extrabold text-[#141413] tabular-nums">
                    $9.000
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPlan('Pase Diario ($9.000)')}
                  className="px-4 py-2.5 rounded-xl bg-[#141413] hover:bg-[#22211e] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0 group"
                >
                  <span>Venir hoy</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F4B400] group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* 3 Membership Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 0.06} immediate={standalone}>
                <div
                  className={`h-full rounded-2xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                    plan.recommended
                      ? 'bg-[#141413] text-white shadow-[0_24px_50px_rgba(20,20,19,0.22)] ring-1 ring-[#F4B400]/30'
                      : 'bg-white text-[#141413] border border-[#141413]/10 shadow-[0_8px_24px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-xs font-semibold ${
                          plan.recommended ? 'text-stone-300' : 'text-[#5C5B57]'
                        }`}
                      >
                        {plan.duration}
                      </span>
                      {plan.recommended && (
                        <span className="text-xs font-bold uppercase tracking-wider text-[#F4B400]">
                          Plan recomendado
                        </span>
                      )}
                    </div>

                    <h3 className="m-text-4">{plan.name}</h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-display text-4xl sm:text-5xl font-extrabold tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`text-xs ${
                          plan.recommended ? 'text-stone-300' : 'text-[#5C5B57]'
                        }`}
                      >
                        CLP
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-mono text-xs tabular-nums ${
                        plan.recommended ? 'text-[#F4B400]' : 'text-[#5C5B57]'
                      }`}
                    >
                      {plan.monthlyEquivalent} · Matrícula $0
                    </p>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        plan.recommended ? 'text-stone-300' : 'text-[#5C5B57]'
                      }`}
                    >
                      {plan.summary}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-current/15 space-y-2.5 text-sm">
                      {plan.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              plan.recommended ? 'text-[#F4B400]' : 'text-[#C99712]'
                            }`}
                          />
                          <span className={plan.recommended ? 'text-stone-200' : 'text-[#141413]'}>
                            {inc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(`${plan.name} (${plan.price})`)}
                      className={
                        plan.recommended
                          ? 'm-btn w-full'
                          : 'w-full min-h-[46px] px-5 rounded-xl bg-[#141413] hover:bg-[#22211e] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer'
                      }
                    >
                      <span>{plan.ctaLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailPlan(plan)}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        plan.recommended
                          ? 'text-stone-300 hover:text-white hover:bg-white/10'
                          : 'text-[#5C5B57] hover:text-[#141413] hover:bg-[#F5F4F0]'
                      }`}
                    >
                      <Info className="w-3.5 h-3.5" />
                      Ver detalle del plan
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Comparison Table + Personalizadas & Payment Info */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white rounded-xl p-6 sm:p-8 border border-[#141413]/10 overflow-x-auto">
              <h3 className="m-text-7 text-[#141413] mb-4">Comparación rápida entre planes</h3>
              <table className="w-full text-left text-sm border-collapse min-w-[480px]">
                <thead>
                  <tr className="border-b border-[#141413]/15 text-xs text-[#5C5B57]">
                    <th className="py-2.5 pr-4 font-semibold">Incluye</th>
                    <th className="py-2.5 px-3 font-semibold">Trimestral</th>
                    <th className="py-2.5 px-3 font-semibold text-[#141413]">Semestral (Rec.)</th>
                    <th className="py-2.5 pl-3 font-semibold">Anual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/10 text-xs sm:text-sm">
                  <tr>
                    <td className="py-3 pr-4 font-medium">Duración</td>
                    <td className="py-3 px-3 tabular-nums text-[#5C5B57]">90 días</td>
                    <td className="py-3 px-3 tabular-nums font-bold">180 días</td>
                    <td className="py-3 pl-3 tabular-nums text-[#5C5B57]">365 días</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Equivalente mensual</td>
                    <td className="py-3 px-3 tabular-nums text-[#5C5B57]">$69.966</td>
                    <td className="py-3 px-3 tabular-nums font-bold">$63.316</td>
                    <td className="py-3 pl-3 tabular-nums text-[#5C5B57]">$55.825</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Matrícula</td>
                    <td className="py-3 px-3 text-[#8A6D1D] font-semibold">$0 (Sin matrícula)</td>
                    <td className="py-3 px-3 text-[#8A6D1D] font-semibold">$0 (Sin matrícula)</td>
                    <td className="py-3 pl-3 text-[#8A6D1D] font-semibold">$0 (Sin matrícula)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Clases grupales + Sala de pesas libre</td>
                    <td className="py-3 px-3">Acceso libre</td>
                    <td className="py-3 px-3 font-semibold">Acceso libre</td>
                    <td className="py-3 pl-3">Acceso libre</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Clases Personalizadas 1 a 1</td>
                    <td className="py-3 px-3">Opcional con plan</td>
                    <td className="py-3 px-3 font-semibold">Opcional con plan</td>
                    <td className="py-3 pl-3">Opcional con plan</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-8 border border-[#141413]/10 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413] mb-2">
                  <CreditCard className="w-4 h-4 text-[#d99b00]" />
                  <span>Medios de pago y convenios</span>
                </div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  Aceptamos <strong className="text-[#141413]">Webpay</strong>, tarjetas de crédito
                  y débito, transferencia bancaria y convenios con{' '}
                  <strong className="text-[#141413]">Wellhub, ClassPass y Banco Falabella</strong>.
                </p>
              </div>
              <div className="pt-4 border-t border-[#141413]/10">
                <p className="font-display text-base font-bold text-[#141413]">
                  Clases Personalizadas
                </p>
                <p className="mt-1 text-xs text-[#5C5B57] leading-relaxed">
                  Sesiones individuales con Cristián o Alejandro para mejorar técnica, coordinación
                  y confianza. Sujetas a contar con un plan vigente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo es tu Primera Clase Gratis */}
      <section className="bg-white py-[var(--space-2)] px-[var(--space-1)] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-3xl mb-14">
            <h2 className="m-text-3 text-[#141413]">Tu primera clase gratis</h2>
            <p className="mt-4 m-text-5 text-[#5C5B57]">
              Así de simple es venir a probar BXO en San Lucas 230, Lo Barnechea. Sin experiencia
              previa y con todo el equipo listo para prestarte.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl overflow-hidden bg-[#141413] text-white border border-[#141413]/10 shadow-[0_20px_48px_rgba(0,0,0,0.14)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={BXO_IMAGES.hero}
                    alt="Primera clase de boxeo en BXO Lo Barnechea"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <p className="text-xs font-light uppercase tracking-[0.14em] text-[#F4B400]">
                      60 minutos · Sin matrícula · Guantes prestados
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                      Ven a vivir tu primera clase ($0)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookTrial('Box (Clase de prueba gratis)')}
                    className="m-btn w-full group"
                  >
                    <span>Quiero probar mi clase gratis</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </Reveal>

            <ul className="lg:col-span-7 space-y-8">
              {TRIAL_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.05}>
                  <li className="pt-6 border-t border-[#141413]/15 grid gap-2 max-w-xl">
                    <h3 className="m-text-4 text-[#141413]">{step.title}</h3>
                    <p className="text-base text-[#5C5B57] leading-relaxed">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Plan Detail Modal */}
      {detailPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-detail-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden border border-[#141413]/15 apple-panel-in">
            <div className="px-6 py-4 border-b border-[#141413]/10 flex items-center justify-between">
              <h3 id="plan-detail-title" className="font-display text-lg font-bold text-[#141413]">
                {detailPlan.name} · {detailPlan.price}
              </h3>
              <button
                type="button"
                onClick={() => setDetailPlan(null)}
                aria-label="Cerrar detalle del plan"
                className="p-2 rounded-lg text-[#5C5B57] hover:text-[#141413] hover:bg-[#F5F4F0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#5C5B57] leading-relaxed">{detailPlan.summary}</p>
              <div className="m-surface p-4 space-y-2 text-xs sm:text-sm">
                <p className="font-display font-bold text-[#141413]">¿Qué incluye exactamente?</p>
                <ul className="space-y-1.5 text-[#5C5B57]">
                  {detailPlan.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C99712] mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[#5C5B57]">{detailPlan.paymentNote}</p>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDetailPlan(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#141413]/15 text-xs font-semibold text-[#141413] hover:bg-[#F5F4F0] cursor-pointer"
                >
                  Volver
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const selected = `${detailPlan.name} (${detailPlan.price})`;
                    setDetailPlan(null);
                    onSelectPlan(selected);
                  }}
                  className="m-btn"
                >
                  <span>Contratar plan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

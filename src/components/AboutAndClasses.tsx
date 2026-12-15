import React, { useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import {
  BXO_IMAGES,
  BXO_PILLARS,
  COACHES,
  DISCIPLINES,
  DisciplineId,
} from '../data/bxoData';
import { BxoIconMark } from './BeeLogo';
import { Reveal } from './Reveal';
import { PageBanner } from './PageBanner';

interface AboutAndClassesProps {
  onSelectClassSchedule: (disciplineId: DisciplineId) => void;
  onBookClass: (disciplineName: string) => void;
  mode?: 'both' | 'clases' | 'nosotros';
  onBackHome?: () => void;
}

export const AboutAndClasses: React.FC<AboutAndClassesProps> = ({
  onSelectClassSchedule,
  onBookClass,
  mode = 'both',
  onBackHome,
}) => {
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const showClases = mode === 'both' || mode === 'clases';
  const showNosotros = mode === 'both' || mode === 'nosotros';

  return (
    <>
      {mode === 'clases' && onBackHome && (
        <PageBanner
          eyebrow="Disciplinas BXO · San Lucas 230"
          title="Clases"
          subtitle="Seis espacios pensados para partir desde cero, pulir tu técnica, entrenar funcional con pesas o traer a tus hijos."
          onBackHome={onBackHome}
          actions={
            <button
              type="button"
              onClick={() => onBookClass('Box (Primera clase gratis)')}
              className="m-btn group"
            >
              <span>Agenda tu primera clase gratis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </button>
          }
        />
      )}

      {mode === 'nosotros' && onBackHome && (
        <PageBanner
          eyebrow="Comunidad y equipo · Desde 2005"
          title="Nosotros"
          subtitle="Cristián Bruzzone fundó BXO para sacar el boxeo del ambiente frío e intimidante y transformarlo en un lugar cercano para todos."
          onBackHome={onBackHome}
          actions={
            <button
              type="button"
              onClick={() => onBookClass('Primera clase con el equipo BXO')}
              className="m-btn group"
            >
              <span>Ven a conocernos gratis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </button>
          }
        />
      )}

      {/* Nuestras Clases (6 Disciplinas) */}
      {showClases && (
        <section
          id="clases"
          className="bg-[#F5F4F0] py-[var(--space-2)] px-[var(--space-1)] border-t border-b border-[#141413]/10"
        >
          <div className="max-w-7xl mx-auto">
            {mode === 'both' && (
              <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-10 lg:mb-14">
                <h2 className="m-text-3 text-[#141413]">Nuestras clases</h2>
                <p className="m-text-5 text-[#5C5B57] max-w-md">
                  Seis espacios pensados para aprender desde cero, perfeccionar tu técnica,
                  entrenar con pesas o traer a tus hijos.
                </p>
              </Reveal>
            )}

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DISCIPLINES.map((disc, idx) => (
                <Reveal
                  key={disc.id}
                  delay={Math.min(idx * 0.05, 0.25)}
                  immediate={mode === 'clases' && idx < 2}
                >
                  <li className="relative rounded-[20px] overflow-hidden bg-[#141413] text-white min-h-[380px] sm:min-h-[420px] flex flex-col justify-between group shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
                    <img
                      src={disc.image}
                      alt={disc.imageAlt}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/55 to-[#141413]/30" />

                    {/* Top Clean Unboxed Metadata */}
                    <div className="relative z-10 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-2 text-[11px] font-light uppercase tracking-[0.1em] text-white/80">
                      <span className="inline-flex items-center gap-2">
                        <span>{disc.audience}</span>
                        <span aria-hidden="true">·</span>
                        <span>{disc.experience}</span>
                      </span>
                      <span className="font-mono">{disc.duration}</span>
                    </div>

                    {/* Bottom Content & Refined CTAs */}
                    <div className="relative z-10 p-6 sm:p-8 space-y-4">
                      <div>
                        <h3 className="m-text-4 text-white">{disc.name}</h3>
                        <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                          {disc.description}
                        </p>
                        <p className="mt-2 text-xs text-[#F4B400] font-medium">
                          Profesores: {disc.coaches.join(' · ')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => onBookClass(disc.name)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-b from-[#F7BE1C] to-[#E5A400] hover:from-[#FFD147] hover:to-[#EDA900] text-[#141413] text-xs font-bold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 shadow-md cursor-pointer group/btn"
                        >
                          <span>Quiero probar esta clase</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectClassSchedule(disc.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#141413] text-white border border-white/25 text-xs font-semibold transition-all duration-200 cursor-pointer"
                        >
                          <span>Elegir horario</span>
                        </button>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Nosotros, Historia de Cristián + Collage Asimétrico + Profesores */}
      {showNosotros && (
        <section
          id="nosotros"
          className="bg-white py-[var(--space-2)] px-[var(--space-1)] border-b border-[#141413]/10"
        >
          <div className="max-w-7xl mx-auto">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[#5C5B57] mb-3">
                  Nuestra historia desde 2005
                </p>
                <h2 className="m-text-3 text-[#141413]">Cristián y BXO</h2>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="m-text-5 text-[#141413]">
                  Las personas eligen dónde entrenar por las personas, no por las máquinas.
                </p>
                <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
                  Cristián Bruzzone fundó BXO alrededor de 2005 para abrir las puertas del boxeo a
                  todo el mundo. Hoy sigue presente cada semana en San Lucas 230 junto a Alejandro,
                  Vicente, Richard y Ranses.
                </p>
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="m-btn-2"
                >
                  <span className="relative inline-flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Escuchar historia de Cristián
                  </span>
                </button>
              </div>
            </Reveal>

            {/* Asymmetric Collage (5 Photos + Coaches Roles List) */}
            <Reveal delay={0.06}>
              <div className="onda-studio-collage mb-16">
                <div className="onda-shot onda-shot-1 col-span-2 aspect-[3/2] rounded-[16px] overflow-hidden bg-[#F5F4F0]">
                  <img
                    src={BXO_IMAGES.coachesTeam}
                    alt="Equipo de profesores BXO Boxing"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="onda-shot onda-shot-2 aspect-[3/4] rounded-[16px] overflow-hidden bg-[#F5F4F0]">
                  <img
                    src={BXO_IMAGES.cristian}
                    alt="Cristián Bruzzone fundador de BXO"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="onda-shot onda-shot-3 aspect-[3/4] rounded-[16px] overflow-hidden bg-[#F5F4F0]">
                  <img
                    src={BXO_IMAGES.boxClass}
                    alt="Clase técnica de boxeo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="onda-shot onda-shot-4 col-span-2 aspect-[3/2] rounded-[16px] overflow-hidden bg-[#F5F4F0]">
                  <img
                    src={BXO_IMAGES.hero}
                    alt="Comunidad entrenando en grupo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="onda-shot onda-shot-5 col-span-2 aspect-[3/2] rounded-[16px] overflow-hidden bg-[#F5F4F0]">
                  <img
                    src={BXO_IMAGES.functional}
                    alt="Zona funcional y sala de pesas"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>

                <div className="onda-studio-roles col-span-2 pt-4 lg:pt-0 space-y-3">
                  <h3 className="m-text-7 text-[#141413]">El equipo en el ring</h3>
                  <ul className="divide-y divide-[#141413]/15 border-t border-[#141413]/15">
                    {COACHES.map((coach) => (
                      <li
                        key={coach.id}
                        className="py-3 flex items-baseline justify-between gap-3 text-sm"
                      >
                        <span className="font-display font-bold text-[#141413]">{coach.name}</span>
                        <span className="text-xs text-[#5C5B57] text-right">{coach.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* On standalone /nosotros, show the 5 BXO Pillars explicitly too */}
            {mode === 'nosotros' && (
              <Reveal className="mb-16 pt-10 border-t border-[#141413]/10">
                <h3 className="m-text-4 text-[#141413] mb-6">Los cinco pilares de BXO</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {BXO_PILLARS.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="rounded-2xl bg-[#F5F4F0] p-5 border border-[#141413]/8"
                    >
                      <p className="font-display text-lg font-bold text-[#141413]">
                        {pillar.title}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-[#5C5B57] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Full Coach Profiles Grid */}
            <div id="profesores" className="pt-8 border-t border-[#141413]/10">
              <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <h3 className="m-text-4 text-[#141413]">Conoce a nuestros profesores</h3>
                <p className="text-sm text-[#5C5B57] max-w-md">
                  Cada profe tiene su estilo, pero todos comparten la misma cercanía para que
                  aprendas sin sentirte intimidado.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {COACHES.map((coach, idx) => (
                  <Reveal key={coach.id} delay={Math.min(idx * 0.05, 0.2)}>
                    <article className="m-surface h-full overflow-hidden flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                      <div>
                        <div className="aspect-[4/3] overflow-hidden bg-[#e5e2d8]">
                          <img
                            src={coach.image}
                            alt={`${coach.name}, ${coach.role}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="p-5">
                          <p className="text-xs font-medium text-[#5C5B57]">{coach.role}</p>
                          <h4 className="font-display text-xl font-bold text-[#141413] mt-0.5">
                            {coach.name}
                          </h4>
                          <p className="text-xs font-semibold text-[#141413] mt-2">
                            {coach.specialty}
                          </p>
                          <p className="mt-2 text-xs text-[#5C5B57] leading-relaxed">{coach.bio}</p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-3 border-t border-[#141413]/10">
                        <p className="text-[11px] text-[#5C5B57]">{coach.credentials}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cristián First-Person Story Modal */}
      {storyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cristian-story-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden border border-[#141413]/15 apple-panel-in">
            <div className="px-6 py-4 border-b border-[#141413]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BxoIconMark className="w-5 h-5" />
                <h3
                  id="cristian-story-title"
                  className="font-display text-lg font-bold text-[#141413]"
                >
                  Cristián Bruzzone · La historia de BXO
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                aria-label="Cerrar historia"
                className="p-2 rounded-lg text-[#5C5B57] hover:text-[#141413] hover:bg-[#F5F4F0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <blockquote className="text-base text-[#141413] leading-relaxed font-medium">
                “Cuando partimos con BXO alrededor de 2005, mucha gente quería aprender boxeo pero
                le daba susto entrar a un gimnasio tradicional. Mi objetivo siempre fue abrir las
                puertas: que llegues a San Lucas 230 sintiendo que te están esperando.”
              </blockquote>
              <p className="text-sm text-[#5C5B57] leading-relaxed">
                “Hoy entrenan acá papás con sus hijos adolescentes, personas que llegaron sin haber
                hecho deporte en años y alumnos que llevan una década con nosotros. El ring y los
                sacos son la excusa; lo que te hace volver es la comunidad.”
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setStoryModalOpen(false);
                    onBookClass('Primera clase con el equipo BXO');
                  }}
                  className="m-btn"
                >
                  <span>Ven a conocernos gratis</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Loader2,
  Play,
  X,
} from 'lucide-react';
import {
  BXO_IMAGES,
  BXO_PILLARS,
  DISCIPLINES,
  DisciplineId,
  GOAL_SHORTCUTS,
} from '../data/bxoData';
import { BxoIconMark } from './BeeLogo';
import { Reveal } from './Reveal';

interface HeroAndGoalsProps {
  onBookTrial: (presetDiscipline?: string) => void;
  onSelectGoal: (disciplineId: DisciplineId) => void;
  onNavigateClasses?: () => void;
}

export const HeroAndGoals: React.FC<HeroAndGoalsProps> = ({
  onBookTrial,
  onSelectGoal,
  onNavigateClasses,
}) => {
  const [reelOpen, setReelOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [goalInput, setGoalInput] = useState('Comenzar boxeo desde cero');
  const [experienceInput, setExperienceInput] = useState('Sin experiencia previa');
  const [advisorLoading, setAdvisorLoading] = useState(false);
  const [advisorError, setAdvisorError] = useState<string | null>(null);
  const [advisorReply, setAdvisorReply] = useState<string | null>(null);

  const handleAdvisorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      setAdvisorError('Cuéntanos brevemente qué horario, edad o meta tienes en mente.');
      return;
    }
    setAdvisorLoading(true);
    setAdvisorError(null);
    setAdvisorReply(null);

    try {
      const response = await fetch('/api/coach-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          goal: goalInput,
          experience: experienceInput,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setAdvisorError(data.error || 'No pudimos obtener respuesta en este momento.');
      } else {
        setAdvisorReply(data.recommendation);
      }
    } catch {
      setAdvisorError(
        'Error de conexión. Puedes escribirnos directo por WhatsApp al +56 9 6467 8701.'
      );
    } finally {
      setAdvisorLoading(false);
    }
  };

  return (
    <>
      {/* Onda Section 1: Hero with Real Class Photography + Giant Display Word & Rotating Aperture */}
      <section
        id="inicio"
        className="relative min-h-[100svh] flex flex-col justify-between px-[var(--space-1)] pt-28 lg:pt-32 pb-8 overflow-hidden bg-[#141413] text-white"
      >
        {/* Real Class Background Photo with Warm Measured Scrim */}
        <div className="absolute inset-0">
          <img
            src={BXO_IMAGES.hero}
            alt="Alumnos entrenando y riendo en una clase real de BXO Boxing Lo Barnechea"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141413]/80 via-[#141413]/45 to-[#141413]/92" />
        </div>

        {/* Top Intro Block */}
        <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 lg:pt-6">
          <Reveal immediate y={12} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-light uppercase tracking-[0.16em] text-[#F4B400]">
              Para todos los niveles
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] text-white text-balance">
              BXO es más que boxeo
            </h1>

            <p className="m-text-5 text-white/90 max-w-xl">
              Es entrenar, aprender, compartir y pasarlo bien. No importa si nunca has usado unos
              guantes o si llevas años boxeando: en BXO siempre hay un lugar para ti.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookTrial('Box (Clase de prueba gratis)')}
                  className="m-btn group"
                >
                  <span>Quiero probar mi primera clase gratis</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                </button>
                <a
                  href="/clases"
                  onClick={(e) => {
                    if (onNavigateClasses) {
                      e.preventDefault();
                      onNavigateClasses();
                    }
                  }}
                  className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#141413] text-white text-sm font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] whitespace-nowrap"
                >
                  <span>Explorar nuestras clases</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-3 text-white/85 hover:text-[#F4B400] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current text-[#F4B400]" />
                  <span>Ver ambiente real</span>
                </button>
              </div>
              <p className="text-xs text-white/75">
                Te prestamos guantes y vendas · No necesitas experiencia previa
              </p>
            </div>
          </Reveal>

          {/* Real Upright Class Photography */}
          <Reveal immediate delay={0.08} y={14} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#22211e] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
              <img
                src={BXO_IMAGES.boxClass}
                alt="Clase grupal y trabajo en manoplas en BXO Boxing"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
          </Reveal>
        </div>

        {/* Bottom Informative Disciplines Strip (Light All-Caps, Non-Clickable Look) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto pt-5 mt-8 border-t border-white/15">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 lg:gap-y-0 lg:divide-x divide-white/10">
            {DISCIPLINES.map((disc) => (
              <li
                key={disc.id}
                className="lg:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-[11px] sm:text-xs font-light uppercase tracking-[0.14em] text-white/90 leading-snug">
                  {disc.name}
                </p>
                <p className="text-[10px] font-light uppercase tracking-[0.12em] text-white/50 mt-1">
                  {disc.shortTitle}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Onda Section 2: Statement ("No necesitas ser profesional para comenzar.") + Pillars + ¿Qué estás buscando? */}
      <section id="statement" className="bg-white py-[var(--space-2)] px-[var(--space-1)]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="m-text-2 text-[#141413] text-balance">
              <span className="block">No necesitas ser</span>
              <span className="block">profesional para empezar</span>
            </h2>
          </Reveal>

          {/* Onda statement__body: Left Lead + Goal Shortcuts / Right 5 Pillars Index */}
          <div className="mt-12 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal delay={0.05} className="lg:col-span-7 space-y-8">
              <p className="text-xl sm:text-3xl font-medium tracking-tight leading-snug text-[#141413] max-w-2xl">
                En BXO entrenas para superarte, aprender técnica real y despejar la mente en grupo.
                Aquí no hay miradas de juicio: hay comunidad, risas y profesores que te acompañan
                desde el día uno.
              </p>

              {/* ¿Qué estás buscando? Interactive Goal Router */}
              <div className="m-surface p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#141413]">
                      ¿Qué estás buscando hoy?
                    </h3>
                    <p className="text-sm text-[#5C5B57] mt-0.5">
                      Elige tu objetivo y te llevamos directo a la clase y sus horarios.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAdvisorOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#141413]/15 hover:border-[#141413] text-xs font-semibold text-[#141413] cursor-pointer transition-colors"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#d99b00]" />
                    {advisorOpen ? 'Cerrar guía' : 'Te ayudamos a elegir'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {GOAL_SHORTCUTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectGoal(item.disciplineId)}
                      className="text-left p-4 rounded-2xl bg-white border border-[#141413]/10 hover:border-[#141413] transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div>
                        <p className="font-display text-sm sm:text-base font-bold text-[#141413]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#5C5B57] mt-0.5">{item.detail}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#141413] shrink-0 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>

                {advisorOpen && (
                  <form
                    onSubmit={handleAdvisorSubmit}
                    className="pt-5 border-t border-[#141413]/10 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="advisor-goal"
                          className="block text-xs font-semibold text-[#141413] mb-1"
                        >
                          Objetivo
                        </label>
                        <select
                          id="advisor-goal"
                          value={goalInput}
                          onChange={(e) => setGoalInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/15 rounded-xl text-[#141413]"
                        >
                          <option>Comenzar boxeo desde cero</option>
                          <option>Mejorar técnica de boxeo</option>
                          <option>Acondicionamiento físico, funcional y pesas</option>
                          <option>Clases para niño o adolescente (8 a 17 años)</option>
                          <option>Clases personalizadas 1 a 1</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="advisor-exp"
                          className="block text-xs font-semibold text-[#141413] mb-1"
                        >
                          Experiencia
                        </label>
                        <select
                          id="advisor-exp"
                          value={experienceInput}
                          onChange={(e) => setExperienceInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/15 rounded-xl text-[#141413]"
                        >
                          <option>Sin experiencia previa</option>
                          <option>Hice otro deporte pero nunca boxeo</option>
                          <option>Tengo base técnica en boxeo</option>
                          <option>Busco retomar después de un tiempo</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ej: Trabajo hasta las 18:30 y quiero partir de cero sin lesionarme..."
                        className="flex-1 px-4 py-2.5 text-sm bg-white border border-[#141413]/15 rounded-xl text-[#141413]"
                      />
                      <button
                        type="submit"
                        disabled={advisorLoading}
                        className="m-btn disabled:opacity-60"
                      >
                        <span className="relative inline-flex items-center gap-2">
                          {advisorLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                          {advisorLoading ? 'Pensando...' : 'Recomendar'}
                        </span>
                      </button>
                    </div>

                    {advisorError && (
                      <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                        {advisorError}
                      </p>
                    )}

                    {advisorReply && (
                      <div className="bg-white border border-[#141413]/10 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Orientación BXO</span>
                        </div>
                        <p className="text-sm text-[#141413] leading-relaxed whitespace-pre-line">
                          {advisorReply}
                        </p>
                        <button
                          type="button"
                          onClick={() => onBookTrial('Primera clase gratis (orientada)')}
                          className="m-btn group"
                        >
                          <span>Quiero probar esta clase gratis</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </Reveal>

            {/* Right Column: 5 Pilares BXO */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#5C5B57] mb-4">
                Pilares de nuestra comunidad
              </p>
              <ul className="divide-y divide-[#141413]/12 border-t border-b border-[#141413]/12">
                {BXO_PILLARS.map((pillar) => (
                  <li key={pillar.number} className="py-4">
                    <p className="font-display text-lg font-bold text-[#141413]">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-sm text-[#5C5B57] leading-relaxed">
                      {pillar.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Class Atmosphere Preview Modal */}
      {reelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-3xl w-full overflow-hidden border border-[#141413]/15">
            <div className="px-6 py-4 border-b border-[#141413]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BxoIconMark className="w-5 h-5" />
                <h3 id="reel-modal-title" className="font-display text-lg font-bold text-[#141413]">
                  Un día real en BXO Lo Barnechea
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReelOpen(false)}
                aria-label="Cerrar vista previa"
                className="p-2 rounded-lg text-[#5C5B57] hover:text-[#141413] hover:bg-[#F3F1EA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <img
                  src={BXO_IMAGES.hero}
                  alt="Sacos y sonrisas en BXO"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl aspect-[4/3] w-full object-cover"
                />
                <img
                  src={BXO_IMAGES.boxClass}
                  alt="Manoplas con profesora sonriendo"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl aspect-[4/3] w-full object-cover"
                />
                <img
                  src={BXO_IMAGES.coachesTeam}
                  alt="Profesores BXO compartiendo"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="text-sm text-[#5C5B57] leading-relaxed">
                En cada sesión de 60 minutos combinas técnica paso a paso, rounds en saco, trabajo
                funcional y el acompañamiento cercano de nuestros profesores. Te prestamos guantes y
                vendas en tu primera clase gratis.
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setReelOpen(false);
                    onBookTrial('Box (Clase de prueba gratis)');
                  }}
                  className="m-btn group"
                >
                  <span>Quiero venir a probar gratis</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

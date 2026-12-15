import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  HelpCircle,
  MapPin,
  User,
} from 'lucide-react';
import {
  BXO_CONTACT,
  DISCIPLINES,
  DisciplineId,
  ScheduleSlot,
  WEEKLY_SCHEDULE,
} from '../data/bxoData';
import CalendarThree, { AppointmentSlotOption } from '@/components/ui/calendar-03';
import { WhatsAppIcon } from './SocialIcons';

interface WeeklyScheduleProps {
  selectedDiscipline: DisciplineId | 'all';
  onChangeDiscipline: (id: DisciplineId | 'all') => void;
  onReserveSlot: (slot: ScheduleSlot) => void;
  onBookTrial: () => void;
  onBackHome: () => void;
}

interface ScheduleHomeTeaserProps {
  onOpenSchedule: (disciplineId?: DisciplineId | 'all') => void;
  onBookTrial: () => void;
}

const DAYS: ScheduleSlot['day'][] = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

const SHORT_DAY_LABEL: Record<ScheduleSlot['day'], string> = {
  Lunes: 'Lun',
  Martes: 'Mar',
  Miércoles: 'Mié',
  Jueves: 'Jue',
  Viernes: 'Vie',
  Sábado: 'Sáb',
};

const JS_DAY_TO_BXO: Record<number, ScheduleSlot['day'] | null> = {
  0: null, // Domingo cerrado
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
};

/* Sober Apple Titanium / Space Gray / Warm Champagne palette */
const APPLE_EVENT_STYLE: Record<
  DisciplineId,
  { surface: string; selectedSurface: string; indicator: string }
> = {
  box: {
    surface: 'bg-[#F7F4EA] hover:bg-[#F1ECD8] border-[#C9A23F]/28 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-[#F4B400]/50',
    indicator: 'bg-[#C99712]',
  },
  tecnica: {
    surface: 'bg-[#F2F2F5] hover:bg-[#E8E8EE] border-[#1D1D1F]/12 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-white/20',
    indicator: 'bg-[#6E6E73]',
  },
  ninos: {
    surface: 'bg-[#EFECE6] hover:bg-[#E7E3DA] border-[#1D1D1F]/12 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-white/20',
    indicator: 'bg-[#8E8577]',
  },
  funcional: {
    surface: 'bg-[#ECECEE] hover:bg-[#E2E2E7] border-[#1D1D1F]/14 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-white/20',
    indicator: 'bg-[#48484A]',
  },
  sparring: {
    surface: 'bg-[#E5E5EA] hover:bg-[#DBDCE2] border-[#1D1D1F]/16 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-white/20',
    indicator: 'bg-[#2C2C2E]',
  },
  personalizadas: {
    surface: 'bg-[#FAF8F3] hover:bg-[#F3EFE4] border-[#A2845E]/28 text-[#1D1D1F]',
    selectedSurface:
      'bg-[#1D1D1F] border-[#1D1D1F] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] ring-1 ring-[#F4B400]/40',
    indicator: 'bg-[#9E825E]',
  },
};

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function getNextDateForDiscipline(disciplineId: DisciplineId | 'all', fromDate?: Date): Date {
  const base = startOfDay(fromDate || new Date());
  for (let offset = 0; offset <= 14; offset++) {
    const candidate = new Date(base);
    candidate.setDate(base.getDate() + offset);
    const bxoDay = JS_DAY_TO_BXO[candidate.getDay()];
    if (!bxoDay) continue;
    const hasSlots = WEEKLY_SCHEDULE.some(
      (s) => s.day === bxoDay && (disciplineId === 'all' || s.disciplineId === disciplineId)
    );
    if (hasSlots) return candidate;
  }
  return base;
}

function formatLongSpanishDate(date: Date): string {
  return new Intl.DateTimeFormat('es-CL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function formatEndTime(startTime: string, disciplineId: DisciplineId): string {
  const duration = disciplineId === 'ninos' ? 55 : 60;
  const total = timeToMinutes(startTime) + duration;
  const hh = String(Math.floor(total / 60)).padStart(2, '0');
  const mm = String(total % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getCurrentBxoDay(): ScheduleSlot['day'] {
  const jsDay = new Date().getDay();
  return JS_DAY_TO_BXO[jsDay] || 'Lunes';
}

interface PositionedSlot {
  slot: ScheduleSlot;
  topPx: number;
  heightPx: number;
  colIndex: number;
  totalCols: number;
}

function layoutBandSlots(
  slots: ScheduleSlot[],
  bandStartMin: number,
  pxPerMinute: number
): PositionedSlot[] {
  const sorted = [...slots].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
  const items = sorted.map((slot) => {
    const start = timeToMinutes(slot.time);
    const dur = slot.disciplineId === 'ninos' ? 55 : 60;
    return {
      slot,
      start,
      end: start + dur,
      colIndex: 0,
      totalCols: 1,
    };
  });

  for (let i = 0; i < items.length; i++) {
    const current = items[i];
    const overlapping = items.filter(
      (other) => other.start < current.end && current.start < other.end
    );
    if (overlapping.length > 1) {
      overlapping.sort((a, b) => a.start - b.start || a.slot.id.localeCompare(b.slot.id));
      overlapping.forEach((item, idx) => {
        item.colIndex = idx;
        item.totalCols = Math.max(item.totalCols, overlapping.length);
      });
    }
  }

  return items.map((item) => ({
    slot: item.slot,
    topPx: (item.start - bandStartMin) * pxPerMinute,
    heightPx: Math.max((item.end - item.start) * pxPerMinute - 4, 54),
    colIndex: item.colIndex,
    totalCols: item.totalCols,
  }));
}

/* Compact Apple Calendar Widget Preview on Home */
export const ScheduleHomeTeaser: React.FC<ScheduleHomeTeaserProps> = ({
  onOpenSchedule,
  onBookTrial,
}) => {
  const isSunday = new Date().getDay() === 0;
  const previewDay = getCurrentBxoDay();
  const todaySlots = useMemo(
    () => WEEKLY_SCHEDULE.filter((s) => s.day === previewDay).slice(0, 4),
    [previewDay]
  );

  return (
    <section
      id="horarios"
      className="bg-[#1C1B19] text-white py-[var(--space-2)] px-[var(--space-1)] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="m-text-3 text-white">Horarios</h2>
          <p className="m-text-5 text-[#b8b5ad] max-w-xl">
            Elige la clase que quieres probar, selecciona el día en el calendario y reserva tu cupo
            paso a paso. Sala de pesas y zona funcional abiertas en horario continuado.
          </p>

          <dl className="divide-y divide-white/12 border-y border-white/12 text-sm max-w-md pt-1">
            {BXO_CONTACT.hours.map((h) => (
              <div key={h.days} className="py-2.5 flex items-center justify-between gap-4">
                <dt className="font-medium text-white">{h.days}</dt>
                <dd className="font-mono text-xs sm:text-sm font-semibold text-[#F4B400] tabular-nums">
                  {h.hours}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenSchedule('all')}
              className="m-btn group"
            >
              <span>Elegir clase y horario</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </button>
            <button
              type="button"
              onClick={onBookTrial}
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl border border-white/25 bg-white/10 hover:bg-white hover:text-[#141413] text-white text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>Probar una clase gratis</span>
            </button>
          </div>
        </div>

        {/* Sober Apple Widget Preview */}
        <div className="lg:col-span-6">
          <div className="rounded-[22px] bg-white border border-black/[0.08] shadow-[0_14px_38px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-6 py-4 bg-[#FBFBFD]/90 backdrop-blur-md border-b border-black/[0.07] flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6D1D]">
                  {isSunday ? 'Próxima jornada' : 'Hoy en BXO'}
                </p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F] tracking-tight">
                  {previewDay}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenSchedule('all')}
                className="text-xs font-semibold text-[#1D1D1F] hover:text-[#6E6E73] inline-flex items-center gap-1 transition-colors duration-200 cursor-pointer whitespace-nowrap group"
              >
                <span>Agendar paso a paso</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </button>
            </div>

            <div className="divide-y divide-black/[0.06]">
              {todaySlots.map((slot) => {
                const style = APPLE_EVENT_STYLE[slot.disciplineId];
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => onOpenSchedule(slot.disciplineId)}
                    className="w-full px-6 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F5F5F7]/80 active:scale-[0.995] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-16 shrink-0">
                        <p className="font-mono text-sm font-semibold text-[#1D1D1F] tabular-nums">
                          {slot.time}
                        </p>
                        <p className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
                          {formatEndTime(slot.time, slot.disciplineId)}
                        </p>
                      </div>

                      <span
                        className={`w-[3px] h-8 rounded-full shrink-0 ${style.indicator}`}
                        aria-hidden="true"
                      />

                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[#1D1D1F] truncate">
                          {slot.disciplineName}
                        </p>
                        <p className="text-xs text-[#6E6E73] truncate">
                          Profe {slot.coach} · {slot.note}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="px-6 py-3.5 bg-[#FBFBFD] border-t border-black/[0.07] flex items-center justify-between gap-3 text-xs text-[#6E6E73]">
              <span>San Lucas 230 · Sala libre 07:00 – 21:00 hrs</span>
              <button
                type="button"
                onClick={() => onOpenSchedule('all')}
                className="font-semibold text-[#1D1D1F] hover:text-[#6E6E73] transition-colors cursor-pointer shrink-0"
              >
                {WEEKLY_SCHEDULE.length} clases semanales
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Dedicated /horarios Page — Step-by-Step Apple / Shadcn Calendar-03 Picker + Weekly Grid */
export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({
  selectedDiscipline,
  onChangeDiscipline,
  onReserveSlot,
  onBookTrial,
  onBackHome,
}) => {
  const [mode, setMode] = useState<'pasos' | 'semana'>('pasos');
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(() =>
    selectedDiscipline !== 'all' ? 2 : 1
  );

  // Calendar-03 Step 2 state
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() =>
    getNextDateForDiscipline(selectedDiscipline)
  );
  const [chosenSlotId, setChosenSlotId] = useState<string | null>(null);

  // Step 3 form state (submits directly to /api/bookings)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState('Nunca he boxeado (quiero partir desde cero)');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingReference, setBookingReference] = useState<string | null>(null);

  // Weekly grid state
  const [gridSelectedSlotId, setGridSelectedSlotId] = useState<string>(WEEKLY_SCHEDULE[0].id);
  const [helpTab, setHelpTab] = useState<'reservar' | 'cancelar'>('reservar');

  // Sync calendar date whenever discipline changes
  const handleSelectDisciplineStep1 = (discId: DisciplineId | 'all') => {
    onChangeDiscipline(discId);
    const nextDate = getNextDateForDiscipline(discId);
    setSelectedDate(nextDate);
    setChosenSlotId(null);
    setBookingReference(null);
    setSubmitError(null);
    setWizardStep(2);
  };

  const selectedDateBxoDay = useMemo(() => {
    if (!selectedDate) return null;
    return JS_DAY_TO_BXO[selectedDate.getDay()];
  }, [selectedDate]);

  const slotsForSelectedDate = useMemo(() => {
    if (!selectedDateBxoDay) return [];
    return WEEKLY_SCHEDULE.filter(
      (s) =>
        s.day === selectedDateBxoDay &&
        (selectedDiscipline === 'all' || s.disciplineId === selectedDiscipline)
    );
  }, [selectedDateBxoDay, selectedDiscipline]);

  // Auto-select first available slot on that day if current selection isn't in list
  useEffect(() => {
    if (slotsForSelectedDate.length === 0) {
      setChosenSlotId(null);
      return;
    }
    if (!slotsForSelectedDate.some((s) => s.id === chosenSlotId)) {
      setChosenSlotId(slotsForSelectedDate[0].id);
    }
  }, [slotsForSelectedDate, chosenSlotId]);

  const chosenSlot = useMemo(
    () => slotsForSelectedDate.find((s) => s.id === chosenSlotId) || null,
    [slotsForSelectedDate, chosenSlotId]
  );

  const calendarSlotOptions: AppointmentSlotOption[] = useMemo(
    () =>
      slotsForSelectedDate.map((s) => ({
        id: s.id,
        time: `${s.time}`,
        title: s.disciplineName,
        subtitle: `Profe ${s.coach} · ${s.note}`,
      })),
    [slotsForSelectedDate]
  );

  const activeDiscMeta = useMemo(
    () =>
      selectedDiscipline === 'all'
        ? null
        : DISCIPLINES.find((d) => d.id === selectedDiscipline) || null,
    [selectedDiscipline]
  );

  const todayStart = useMemo(() => startOfDay(new Date()), []);

  const isDateDisabled = (date: Date) => {
    const dayStart = startOfDay(date);
    if (dayStart < todayStart) return true;
    // Sundays closed at BXO
    return date.getDay() === 0;
  };

  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosenSlot || !selectedDate) return;
    setSubmitting(true);
    setSubmitError(null);

    const formattedDate = formatLongSpanishDate(selectedDate);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'clase-gratis',
          name,
          phone,
          email,
          discipline: chosenSlot.disciplineName,
          preferredDay: `${chosenSlot.day} (${formattedDate})`,
          preferredTime: chosenSlot.time,
          notes: `Reserva paso a paso web · ${experience} · Profe ${chosenSlot.coach}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No pudimos guardar tu reserva.');
      }
      setBookingReference(data.confirmationCode || 'BXO-CONFIRMADA');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Error al enviar tu solicitud.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetWizardToStep1 = () => {
    setBookingReference(null);
    setSubmitError(null);
    setWizardStep(1);
  };

  // For parrilla semanal tab
  const filteredGridSlots = useMemo(
    () =>
      selectedDiscipline === 'all'
        ? WEEKLY_SCHEDULE
        : WEEKLY_SCHEDULE.filter((s) => s.disciplineId === selectedDiscipline),
    [selectedDiscipline]
  );

  const selectedGridSlot =
    filteredGridSlots.find((s) => s.id === gridSelectedSlotId) ||
    filteredGridSlots[0] ||
    WEEKLY_SCHEDULE[0];

  const morningHours = [7, 8, 9, 10, 11, 12];
  const eveningHours = [16, 17, 18, 19, 20];
  const morningPxPerMin = 56 / 60;
  const eveningPxPerMin = 66 / 60;

  return (
    <>
      {/* Dark Header Strip keeping Transparent Navbar Readable */}
      <section className="bg-[#141413] text-white pt-28 pb-10 sm:pt-32 sm:pb-12 px-[var(--space-1)]">
        <div className="max-w-7xl mx-auto">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-light uppercase tracking-[0.14em] text-white/75 hover:text-[#F4B400] transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al inicio</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="m-text-2 text-white">Horarios</h1>
              <p className="mt-3 m-text-5 text-white/80 max-w-2xl">
                Elige la clase que quieres entrenar, selecciona tu fecha en el calendario y reserva
                en simples pasos. San Lucas 230, Lo Barnechea.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button type="button" onClick={onBookTrial} className="m-btn group">
                <span>Clase gratis rápida · $0</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </button>
              <a
                href={BXO_CONTACT.boxmagicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-lg border border-white/25 bg-white/10 hover:bg-white hover:text-[#1D1D1F] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Socios: BoxMagic</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Apple / Shadcn Calendar-03 Workspace */}
      <section className="bg-[#F5F5F7] py-8 sm:py-12 px-[var(--space-1)] border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[24px] bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden">
            {/* Top Apple Chrome Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#FBFBFD]/90 backdrop-blur-xl border-b border-black/[0.08] flex flex-wrap items-center justify-between gap-4">
              {/* Stepper Breadcrumb (when in Pasos mode) */}
              {mode === 'pasos' ? (
                <nav
                  aria-label="Pasos para agendar clase"
                  className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setBookingReference(null);
                      setWizardStep(1);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      wizardStep === 1
                        ? 'bg-[#1D1D1F] text-white'
                        : 'text-[#1D1D1F] hover:bg-black/[0.05]'
                    }`}
                  >
                    <span>Elige tu clase</span>
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                  <button
                    type="button"
                    onClick={() => {
                      setBookingReference(null);
                      setWizardStep(2);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      wizardStep === 2
                        ? 'bg-[#1D1D1F] text-white'
                        : wizardStep > 2
                        ? 'text-[#1D1D1F] hover:bg-black/[0.05]'
                        : 'text-[#86868B]'
                    }`}
                  >
                    <span>Fecha y hora</span>
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${
                      wizardStep === 3 ? 'bg-[#1D1D1F] text-white' : 'text-[#86868B]'
                    }`}
                  >
                    <span>Confirmar</span>
                  </span>
                </nav>
              ) : (
                <div className="text-xs sm:text-sm text-[#6E6E73] flex items-center gap-2">
                  <span className="font-display font-bold text-[#1D1D1F]">Parrilla semanal</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{filteredGridSlots.length} bloques</span>
                </div>
              )}

              {/* Sliding Apple Segmented Control: Reservar por pasos | Parrilla semanal */}
              <div className="grid grid-cols-2 relative p-1 rounded-[10px] bg-black/[0.06] w-full sm:w-[290px]">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[7px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mode === 'semana' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setMode('pasos')}
                  className={`relative z-10 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    mode === 'pasos' ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Reservar por pasos
                </button>
                <button
                  type="button"
                  onClick={() => setMode('semana')}
                  className={`relative z-10 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    mode === 'semana' ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Parrilla semanal
                </button>
              </div>
            </div>

            {mode === 'pasos' ? (
              <div className="p-5 sm:p-8 lg:p-10 bg-[#FBFBFD]">
                {/* STEP 1: Select the Class */}
                {wizardStep === 1 && (
                  <div key="step-1" className="space-y-6 apple-panel-in">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A6D1D]">
                          Paso 1 de 3
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight mt-1">
                          ¿Qué clase quieres entrenar?
                        </h2>
                        <p className="text-sm text-[#6E6E73] mt-1">
                          Selecciona una disciplina para ver sus días y horarios disponibles en el
                          calendario.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectDisciplineStep1('all')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/[0.12] bg-white hover:bg-[#F5F5F7] text-xs font-semibold text-[#1D1D1F] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                      >
                        <span>Explorar todas las clases por día</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {DISCIPLINES.map((disc) => {
                        const style = APPLE_EVENT_STYLE[disc.id];
                        const totalBlocks = WEEKLY_SCHEDULE.filter(
                          (s) => s.disciplineId === disc.id
                        ).length;
                        const isSelected = selectedDiscipline === disc.id;

                        return (
                          <button
                            key={disc.id}
                            type="button"
                            onClick={() => handleSelectDisciplineStep1(disc.id)}
                            className={`group text-left rounded-[18px] border bg-white overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:shadow-[0_14px_30px_rgba(0,0,0,0.07)] active:scale-[0.99] cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? 'border-[#1D1D1F] ring-1 ring-[#1D1D1F]'
                                : 'border-black/[0.08]'
                            }`}
                          >
                            <div>
                              <div className="h-36 overflow-hidden bg-[#ECECEE] relative">
                                <img
                                  src={disc.image}
                                  alt={disc.imageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                />
                              </div>

                              <div className="p-5">
                                <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
                                  <span
                                    className={`w-2 h-2 rounded-[2px] ${style.indicator}`}
                                    aria-hidden="true"
                                  />
                                  <span>{disc.duration}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{disc.experience}</span>
                                </div>

                                <h3 className="font-display text-xl font-bold text-[#1D1D1F] mt-1.5 tracking-tight">
                                  {disc.name}
                                </h3>

                                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mt-2 line-clamp-2">
                                  {disc.description}
                                </p>
                              </div>
                            </div>

                            <div className="px-5 py-3.5 border-t border-black/[0.06] bg-[#FBFBFD] flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                              <span className="text-[#6E6E73] font-mono tabular-nums">
                                {totalBlocks} bloques/semana
                              </span>
                              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform duration-200">
                                <span>Elegir fecha y hora</span>
                                <ChevronRight className="w-4 h-4" />
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: Calendar-03 Two-Pane Date & Time Appointment Picker */}
                {wizardStep === 2 && (
                  <div key="step-2" className="space-y-6 apple-panel-in">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <button
                          type="button"
                          onClick={() => setWizardStep(1)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer mb-2"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Cambiar clase</span>
                        </button>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                          {activeDiscMeta ? activeDiscMeta.name : 'Todas las clases BXO'}
                        </h2>
                        <p className="text-sm text-[#6E6E73] mt-1">
                          Selecciona un día disponible en el calendario y luego elige tu bloque
                          horario.
                        </p>
                      </div>

                      {/* Quick Discipline Switcher Pills */}
                      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-[11px] bg-black/[0.05] self-start">
                        <button
                          type="button"
                          onClick={() => handleSelectDisciplineStep1('all')}
                          className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-all cursor-pointer ${
                            selectedDiscipline === 'all'
                              ? 'bg-white text-[#1D1D1F] shadow-xs'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                          }`}
                        >
                          Todas
                        </button>
                        {DISCIPLINES.map((disc) => (
                          <button
                            key={disc.id}
                            type="button"
                            onClick={() => handleSelectDisciplineStep1(disc.id)}
                            className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-all cursor-pointer ${
                              selectedDiscipline === disc.id
                                ? 'bg-white text-[#1D1D1F] shadow-xs'
                                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                            }`}
                          >
                            {disc.name.replace('Entrenamiento ', '').replace('Box ', '')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Centered Calendar-03 Component */}
                    <div className="flex justify-center">
                      <CalendarThree
                        className="w-full max-w-3xl"
                        selectedDate={selectedDate}
                        onSelectDate={(d) => {
                          if (d) setSelectedDate(d);
                        }}
                        disabledDate={isDateDisabled}
                        slots={calendarSlotOptions}
                        selectedSlotId={chosenSlot?.id || null}
                        onSelectSlot={(option) => setChosenSlotId(option.id)}
                        headerTitle={
                          selectedDate
                            ? formatLongSpanishDate(selectedDate)
                            : 'Elige una fecha'
                        }
                        headerSubtitle={
                          slotsForSelectedDate.length > 0
                            ? `${slotsForSelectedDate.length} ${
                                slotsForSelectedDate.length === 1
                                  ? 'horario disponible'
                                  : 'horarios disponibles'
                              }`
                            : 'Sin bloques para este filtro'
                        }
                        emptyMessage={`No hay clases de ${
                          activeDiscMeta ? activeDiscMeta.name : 'esta disciplina'
                        } este día.`}
                        emptyActionLabel="Ir al próximo día disponible"
                        onEmptyAction={() =>
                          setSelectedDate(
                            getNextDateForDiscipline(
                              selectedDiscipline,
                              selectedDate
                                ? new Date(selectedDate.getTime() + 86400000)
                                : undefined
                            )
                          )
                        }
                      />
                    </div>

                    {/* Bottom Summary & Next Step Bar */}
                    <div className="max-w-3xl mx-auto rounded-[16px] bg-white border border-black/[0.08] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {chosenSlot && selectedDate ? (
                        <div className="min-w-0">
                          <p className="text-xs text-[#6E6E73]">Tu selección</p>
                          <p className="font-display text-base font-bold text-[#1D1D1F] mt-0.5">
                            {chosenSlot.disciplineName} · {formatLongSpanishDate(selectedDate)}
                          </p>
                          <p className="font-mono text-xs text-[#6E6E73] tabular-nums mt-0.5">
                            {chosenSlot.time} –{' '}
                            {formatEndTime(chosenSlot.time, chosenSlot.disciplineId)} hrs · Profe{' '}
                            {chosenSlot.coach}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm text-[#6E6E73]">
                          Selecciona un bloque horario de la derecha para continuar al último paso.
                        </p>
                      )}

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setWizardStep(1)}
                          className="m-btn-2 min-h-[42px] px-4 text-xs"
                        >
                          Atrás
                        </button>
                        <button
                          type="button"
                          disabled={!chosenSlot || !selectedDate}
                          onClick={() => setWizardStep(3)}
                          className="m-btn min-h-[42px] px-5 disabled:opacity-40 disabled:cursor-not-allowed group"
                        >
                          <span>Continuar</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Confirm Booking & Submit */}
                {wizardStep === 3 && chosenSlot && selectedDate && (
                  <div key="step-3" className="max-w-4xl mx-auto apple-panel-in">
                    <button
                      type="button"
                      onClick={() => {
                        setBookingReference(null);
                        setWizardStep(2);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer mb-5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Cambiar fecha u horario</span>
                    </button>

                    {bookingReference ? (
                      <div className="rounded-[22px] bg-white border border-black/[0.08] p-8 sm:p-10 text-center space-y-5 shadow-[0_12px_34px_rgba(0,0,0,0.05)] apple-panel-in">
                        <div className="w-12 h-12 rounded-full bg-[#1D1D1F] text-[#F4B400] inline-flex items-center justify-center mx-auto">
                          <Check className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                            Tu cupo está reservado
                          </h2>
                          <p className="text-sm text-[#6E6E73] mt-2 max-w-lg mx-auto">
                            Te esperamos en{' '}
                            <strong className="text-[#1D1D1F]">
                              {chosenSlot.disciplineName}
                            </strong>{' '}
                            el{' '}
                            <strong className="text-[#1D1D1F] capitalize">
                              {formatLongSpanishDate(selectedDate)}
                            </strong>{' '}
                            a las{' '}
                            <strong className="text-[#1D1D1F]">{chosenSlot.time} hrs</strong> con
                            Profe {chosenSlot.coach}.
                          </p>
                          <p className="font-mono text-xs text-[#6E6E73] mt-2">
                            Código: {bookingReference} · San Lucas 230, Lo Barnechea
                          </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                          <a
                            href={`${BXO_CONTACT.whatsappUrl}%20Agend%C3%A9%20${encodeURIComponent(
                              `${chosenSlot.disciplineName} el ${formatLongSpanishDate(
                                selectedDate
                              )} a las ${chosenSlot.time}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="m-btn bg-[#25D366] text-[#1D1D1F] hover:bg-[#1ebe5b]"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                            <span>Confirmar por WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetWizardToStep1}
                            className="m-btn-2"
                          >
                            <span>Agendar otra clase</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Summary Card */}
                        <div className="lg:col-span-5 rounded-[20px] bg-white border border-black/[0.08] p-6 space-y-5">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6D1D]">
                              Paso 3 de 3 · Resumen
                            </p>
                            <h2 className="font-display text-2xl font-bold text-[#1D1D1F] mt-1">
                              {chosenSlot.disciplineName}
                            </h2>
                          </div>

                          <dl className="divide-y divide-black/[0.07] border-y border-black/[0.07] text-sm">
                            <div className="py-3 flex items-center justify-between gap-3">
                              <dt className="text-xs text-[#6E6E73] inline-flex items-center gap-1.5">
                                <CalendarIcon className="w-3.5 h-3.5" />
                                <span>Fecha</span>
                              </dt>
                              <dd className="font-semibold text-[#1D1D1F] capitalize text-right">
                                {formatLongSpanishDate(selectedDate)}
                              </dd>
                            </div>
                            <div className="py-3 flex items-center justify-between gap-3">
                              <dt className="text-xs text-[#6E6E73] inline-flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                <span>Horario</span>
                              </dt>
                              <dd className="font-mono text-xs font-semibold text-[#1D1D1F] tabular-nums">
                                {chosenSlot.time} –{' '}
                                {formatEndTime(chosenSlot.time, chosenSlot.disciplineId)} hrs
                              </dd>
                            </div>
                            <div className="py-3 flex items-center justify-between gap-3">
                              <dt className="text-xs text-[#6E6E73] inline-flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5" />
                                <span>Profesor</span>
                              </dt>
                              <dd className="font-semibold text-[#1D1D1F]">{chosenSlot.coach}</dd>
                            </div>
                            <div className="py-3 flex items-center justify-between gap-3">
                              <dt className="text-xs text-[#6E6E73] inline-flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>Sede</span>
                              </dt>
                              <dd className="font-medium text-[#1D1D1F]">San Lucas 230</dd>
                            </div>
                          </dl>

                          <p className="text-xs text-[#6E6E73] leading-relaxed">
                            Primera clase de prueba gratis ($0). Te prestamos guantes y vendas al
                            llegar, y contamos con estacionamiento en el lugar.
                          </p>
                        </div>

                        {/* Confirmation Form */}
                        <form
                          onSubmit={handleStep3Submit}
                          className="lg:col-span-7 rounded-[20px] bg-white border border-black/[0.08] p-6 sm:p-7 space-y-4"
                        >
                          <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                            Completa tus datos para confirmar
                          </h3>

                          <div>
                            <label
                              htmlFor="step-name"
                              className="block text-xs font-semibold text-[#1D1D1F] mb-1"
                            >
                              Nombre completo *
                            </label>
                            <input
                              id="step-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Ej: Camila Valdivieso"
                              className="m-field"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="step-phone"
                                className="block text-xs font-semibold text-[#1D1D1F] mb-1"
                              >
                                WhatsApp / Teléfono *
                              </label>
                              <input
                                id="step-phone"
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+56 9 ..."
                                className="m-field"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="step-email"
                                className="block text-xs font-semibold text-[#1D1D1F] mb-1"
                              >
                                Correo electrónico *
                              </label>
                              <input
                                id="step-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@correo.cl"
                                className="m-field"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="step-exp"
                              className="block text-xs font-semibold text-[#1D1D1F] mb-1"
                            >
                              Tu experiencia previa
                            </label>
                            <select
                              id="step-exp"
                              value={experience}
                              onChange={(e) => setExperience(e.target.value)}
                              className="m-field"
                            >
                              <option value="Nunca he boxeado (quiero partir desde cero)">
                                Nunca he boxeado (quiero partir desde cero)
                              </option>
                              <option value="He entrenado un poco antes">
                                He entrenado un poco antes
                              </option>
                              <option value="Ya practico boxeo o funcional">
                                Ya practico boxeo o funcional
                              </option>
                              <option value="Busco clase para mi hijo/a (8 a 17 años)">
                                Busco clase para mi hijo/a (8 a 17 años)
                              </option>
                            </select>
                          </div>

                          {submitError && (
                            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                              {submitError}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={submitting}
                            className="m-btn w-full mt-2 disabled:opacity-60"
                          >
                            <span>
                              {submitting ? 'Confirmando...' : 'Confirmar mi clase gratis ($0)'}
                            </span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              /* SECONDARY VIEW: Sober Apple Weekly Overview Grid */
              <div key="weekly-overview" className="apple-panel-in">
                <div className="px-4 sm:px-6 py-2.5 bg-[#F5F5F7]/75 border-b border-black/[0.07] overflow-x-auto">
                  <div
                    role="tablist"
                    aria-label="Filtrar parrilla por disciplina"
                    className="inline-flex items-center gap-1 p-1 rounded-[11px] bg-black/[0.05]"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeDiscipline('all')}
                      className={`px-3.5 py-1.5 rounded-[8px] text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedDiscipline === 'all'
                          ? 'bg-white text-[#1D1D1F] shadow-xs'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      Todas
                    </button>
                    {DISCIPLINES.map((disc) => (
                      <button
                        key={disc.id}
                        type="button"
                        onClick={() => onChangeDiscipline(disc.id)}
                        className={`px-3.5 py-1.5 rounded-[8px] text-xs font-semibold transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer ${
                          selectedDiscipline === disc.id
                            ? 'bg-white text-[#1D1D1F] shadow-xs'
                            : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-[3px] shrink-0 ${APPLE_EVENT_STYLE[disc.id].indicator}`}
                          aria-hidden="true"
                        />
                        <span>{disc.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desktop Proportional Grid + Inspector */}
                <div className="hidden lg:grid lg:grid-cols-12">
                  <div className="lg:col-span-8 xl:col-span-9 overflow-x-auto">
                    <div className="grid grid-cols-[62px_repeat(6,minmax(0,1fr))] border-b border-black/[0.08] bg-[#FBFBFD]">
                      <div className="py-3 px-2 text-right font-mono text-[10px] font-semibold text-[#86868B] uppercase">
                        Hora
                      </div>
                      {DAYS.map((day) => {
                        const count = filteredGridSlots.filter((s) => s.day === day).length;
                        return (
                          <div
                            key={day}
                            className="py-2.5 px-3 border-l border-black/[0.06] flex items-center justify-between gap-2"
                          >
                            <span className="font-display text-xs font-bold text-[#1D1D1F]">
                              {SHORT_DAY_LABEL[day]}
                            </span>
                            <span className="font-mono text-[11px] text-[#86868B] tabular-nums">
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Morning Band */}
                    <div
                      className="grid grid-cols-[62px_repeat(6,minmax(0,1fr))] relative"
                      style={{ height: `${6 * 56}px` }}
                    >
                      <div className="relative border-r border-black/[0.06] bg-[#FBFBFD]">
                        {morningHours.map((hr, idx) => (
                          <div
                            key={hr}
                            className={`absolute right-2.5 font-mono text-[11px] text-[#86868B] tabular-nums ${
                              idx === 0 ? 'top-1.5' : '-translate-y-1/2'
                            }`}
                            style={idx === 0 ? undefined : { top: `${idx * 56}px` }}
                          >
                            {String(hr).padStart(2, '0')}:00
                          </div>
                        ))}
                      </div>

                      {DAYS.map((day) => {
                        const morningSlots = filteredGridSlots.filter(
                          (s) => s.day === day && timeToMinutes(s.time) < 13 * 60
                        );
                        const positioned = layoutBandSlots(morningSlots, 7 * 60, morningPxPerMin);

                        return (
                          <div
                            key={day}
                            className="relative border-l border-black/[0.06] bg-white"
                          >
                            {morningHours.map((hr, idx) => (
                              <div
                                key={hr}
                                className="absolute inset-x-0 border-t border-black/[0.05] pointer-events-none"
                                style={{ top: `${idx * 56}px` }}
                              />
                            ))}

                            {positioned.map(({ slot, topPx, heightPx, colIndex, totalCols }) => {
                              const style = APPLE_EVENT_STYLE[slot.disciplineId];
                              const isSelected = selectedGridSlot.id === slot.id;
                              const widthPct = 100 / totalCols;
                              const leftPct = colIndex * widthPct;

                              return (
                                <button
                                  key={slot.id}
                                  type="button"
                                  onClick={() => setGridSelectedSlotId(slot.id)}
                                  style={{
                                    top: `${topPx + 2}px`,
                                    height: `${heightPx}px`,
                                    left: `calc(${leftPct}% + 3px)`,
                                    width: `calc(${widthPct}% - 6px)`,
                                  }}
                                  className={`absolute rounded-[9px] border px-2 py-1.5 text-left cursor-pointer overflow-hidden flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isSelected
                                      ? `${style.selectedSurface} z-10 scale-[1.01]`
                                      : `${style.surface} hover:-translate-y-[1px]`
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p
                                      className={`font-mono text-[10px] font-semibold tabular-nums truncate ${
                                        isSelected ? 'text-[#F4B400]' : 'text-[#6E6E73]'
                                      }`}
                                    >
                                      {slot.time}
                                    </p>
                                    <p className="font-display text-xs font-bold leading-tight truncate mt-0.5">
                                      {slot.disciplineName}
                                    </p>
                                  </div>
                                  <p
                                    className={`text-[10px] truncate ${
                                      isSelected ? 'text-white/75' : 'text-[#6E6E73]'
                                    }`}
                                  >
                                    {slot.coach}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-y border-black/[0.08] bg-[#F5F5F7] px-4 py-2 flex items-center justify-between text-xs text-[#6E6E73]">
                      <span className="font-mono text-[11px] font-semibold text-[#1D1D1F] tabular-nums">
                        13:00 – 16:30
                      </span>
                      <span>Sala libre de pesas y zona funcional abierta todo el día</span>
                      <span className="hidden xl:inline text-[11px] font-medium text-[#1D1D1F]">
                        Lun – Vie
                      </span>
                    </div>

                    {/* Evening Band */}
                    <div
                      className="grid grid-cols-[62px_repeat(6,minmax(0,1fr))] relative"
                      style={{ height: `${5 * 66}px` }}
                    >
                      <div className="relative border-r border-black/[0.06] bg-[#FBFBFD]">
                        {eveningHours.map((hr, idx) => (
                          <div
                            key={hr}
                            className={`absolute right-2.5 font-mono text-[11px] text-[#86868B] tabular-nums ${
                              idx === 0 ? 'top-1.5' : '-translate-y-1/2'
                            }`}
                            style={idx === 0 ? undefined : { top: `${idx * 66}px` }}
                          >
                            {String(hr).padStart(2, '0')}:00
                          </div>
                        ))}
                      </div>

                      {DAYS.map((day) => {
                        const eveningSlots = filteredGridSlots.filter(
                          (s) => s.day === day && timeToMinutes(s.time) >= 16 * 60
                        );
                        const positioned = layoutBandSlots(
                          eveningSlots,
                          16 * 60,
                          eveningPxPerMin
                        );

                        return (
                          <div
                            key={day}
                            className="relative border-l border-black/[0.06] bg-white"
                          >
                            {eveningHours.map((hr, idx) => (
                              <div
                                key={hr}
                                className="absolute inset-x-0 border-t border-black/[0.05] pointer-events-none"
                                style={{ top: `${idx * 66}px` }}
                              />
                            ))}

                            {positioned.map(({ slot, topPx, heightPx, colIndex, totalCols }) => {
                              const style = APPLE_EVENT_STYLE[slot.disciplineId];
                              const isSelected = selectedGridSlot.id === slot.id;
                              const widthPct = 100 / totalCols;
                              const leftPct = colIndex * widthPct;

                              return (
                                <button
                                  key={slot.id}
                                  type="button"
                                  onClick={() => setGridSelectedSlotId(slot.id)}
                                  style={{
                                    top: `${topPx + 2}px`,
                                    height: `${heightPx}px`,
                                    left: `calc(${leftPct}% + 3px)`,
                                    width: `calc(${widthPct}% - 6px)`,
                                  }}
                                  className={`absolute rounded-[9px] border px-2 py-1.5 text-left cursor-pointer overflow-hidden flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isSelected
                                      ? `${style.selectedSurface} z-10 scale-[1.01]`
                                      : `${style.surface} hover:-translate-y-[1px]`
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p
                                      className={`font-mono text-[10px] font-semibold tabular-nums truncate ${
                                        isSelected ? 'text-[#F4B400]' : 'text-[#6E6E73]'
                                      }`}
                                    >
                                      {slot.time}
                                    </p>
                                    <p className="font-display text-xs font-bold leading-tight truncate mt-0.5">
                                      {slot.disciplineName}
                                    </p>
                                  </div>
                                  <p
                                    className={`text-[10px] truncate ${
                                      isSelected ? 'text-white/75' : 'text-[#6E6E73]'
                                    }`}
                                  >
                                    {slot.coach}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inspector */}
                  <aside className="lg:col-span-4 xl:col-span-3 border-l border-black/[0.08] bg-[#FBFBFD] p-6 flex flex-col justify-between">
                    <div key={selectedGridSlot.id} className="space-y-5 apple-panel-in">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
                        Detalle de clase
                      </span>
                      <h2 className="font-display text-2xl font-bold text-[#1D1D1F] tracking-tight">
                        {selectedGridSlot.disciplineName}
                      </h2>
                      <dl className="divide-y divide-black/[0.07] border-y border-black/[0.07] text-sm">
                        <div className="py-3 flex items-center justify-between">
                          <dt className="text-xs text-[#6E6E73]">Día</dt>
                          <dd className="font-semibold text-[#1D1D1F]">{selectedGridSlot.day}</dd>
                        </div>
                        <div className="py-3 flex items-center justify-between">
                          <dt className="text-xs text-[#6E6E73]">Horario</dt>
                          <dd className="font-mono text-xs font-semibold text-[#1D1D1F] tabular-nums">
                            {selectedGridSlot.time} –{' '}
                            {formatEndTime(selectedGridSlot.time, selectedGridSlot.disciplineId)} hrs
                          </dd>
                        </div>
                        <div className="py-3 flex items-center justify-between">
                          <dt className="text-xs text-[#6E6E73]">Profesor</dt>
                          <dd className="font-semibold text-[#1D1D1F]">{selectedGridSlot.coach}</dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={() => onReserveSlot(selectedGridSlot)}
                      className="m-btn w-full justify-center mt-6 group"
                    >
                      <span>Reservar esta clase gratis</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </aside>
                </div>

                {/* Mobile Agenda List inside Weekly Overview */}
                <div className="lg:hidden divide-y divide-black/[0.08]">
                  {DAYS.map((day) => {
                    const daySlots = filteredGridSlots.filter((s) => s.day === day);
                    return (
                      <div key={day} className="p-4 space-y-2">
                        <h3 className="font-display text-sm font-bold text-[#1D1D1F] uppercase tracking-wide">
                          {day}
                        </h3>
                        <div className="divide-y divide-black/[0.06] border border-black/[0.08] rounded-xl bg-white overflow-hidden">
                          {daySlots.map((slot) => (
                            <div
                              key={slot.id}
                              className="px-3.5 py-3 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="font-mono text-xs font-semibold text-[#1D1D1F] tabular-nums">
                                  {slot.time} hrs · Profe {slot.coach}
                                </p>
                                <p className="font-display text-sm font-bold text-[#1D1D1F]">
                                  {slot.disciplineName}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onReserveSlot(slot)}
                                className="px-3 py-1.5 rounded-lg bg-[#1D1D1F] text-[#F4B400] text-xs font-semibold shrink-0 cursor-pointer"
                              >
                                Reservar
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* BoxMagic Reservations & Cancellations — Sober Apple Settings Card */}
          <div className="mt-8 rounded-[22px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#1D1D1F] shrink-0" />
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Reservas y cancelaciones en BoxMagic
                </h3>
              </div>

              <div className="grid grid-cols-2 relative p-1 rounded-[10px] bg-black/[0.06] self-start min-w-[270px] sm:min-w-[320px]">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[7px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    helpTab === 'cancelar' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setHelpTab('reservar')}
                  className={`relative z-10 px-3 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    helpTab === 'reservar'
                      ? 'text-[#1D1D1F]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  ¿Cómo reservar?
                </button>
                <button
                  type="button"
                  onClick={() => setHelpTab('cancelar')}
                  className={`relative z-10 px-3 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    helpTab === 'cancelar'
                      ? 'text-[#1D1D1F]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  ¿Cómo cancelar?
                </button>
              </div>
            </div>

            {helpTab === 'reservar' ? (
              <div
                key="help-reservar"
                className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm apple-list-in"
              >
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Primera clase gratis</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Elige tu clase y hora aquí arriba paso a paso sin necesitar cuenta previa.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Con plan o pase diario</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Entra a la app BXO / BoxMagic, elige tu día y asegura tu cupo con un toque.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Wellhub y ClassPass</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Reserva en tu plataforma y haz check-in en recepción al llegar a San Lucas 230.
                  </p>
                </div>
              </div>
            ) : (
              <div
                key="help-cancelar"
                className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm apple-list-in"
              >
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Abre BoxMagic</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Ingresa a tus clases agendadas y presiona “Cancelar asistencia”.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Hasta 2 horas antes</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Liberar tu cupo a tiempo permite que otro alumno de la comunidad pueda entrenar.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#1D1D1F]">Imprevistos</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    Escríbenos por WhatsApp al {BXO_CONTACT.phoneDisplay} y te ayudamos a
                    reagendar.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

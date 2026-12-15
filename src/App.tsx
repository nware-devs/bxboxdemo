import { useCallback, useEffect, useState } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { HeroAndGoals } from './components/HeroAndGoals';
import { AboutAndClasses } from './components/AboutAndClasses';
import { ScheduleHomeTeaser, WeeklySchedule } from './components/WeeklySchedule';
import { PlansAndCoaches } from './components/PlansAndCoaches';
import { CommunityReviewsAndTrial } from './components/CommunityReviewsAndTrial';
import { FaqAndContactFooter } from './components/FaqAndContactFooter';
import { BookingModal, BookingModalContext } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { DISCIPLINES, DisciplineId, ScheduleSlot } from './data/bxoData';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  nosotros: '/nosotros',
  clases: '/clases',
  horarios: '/horarios',
  planes: '/planes',
  comunidad: '/comunidad',
  contacto: '/contacto',
};

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'BXO Boxing · Más que boxeo | Lo Barnechea',
  nosotros: 'Nosotros y Profesores · BXO Boxing',
  clases: 'Clases y Disciplinas · BXO Boxing',
  horarios: 'Horarios y Reservas · BXO Boxing',
  planes: 'Planes y Primera Clase Gratis · BXO Boxing',
  comunidad: 'Comunidad y Reseñas · BXO Boxing',
  contacto: 'Contacto y Preguntas · BXO Boxing',
};

function resolveRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean.startsWith('/nosotros')) return 'nosotros';
  if (clean.startsWith('/clases')) return 'clases';
  if (clean.startsWith('/horarios')) return 'horarios';
  if (clean.startsWith('/planes')) return 'planes';
  if (clean.startsWith('/comunidad')) return 'comunidad';
  if (clean.startsWith('/contacto')) return 'contacto';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window === 'undefined'
      ? 'home'
      : resolveRouteFromPath(window.location.pathname)
  );
  const [scheduleFilter, setScheduleFilter] = useState<DisciplineId | 'all'>('all');
  const [modalContext, setModalContext] = useState<BookingModalContext | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToElement = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateToPage = useCallback(
    (
      page: PageRoute,
      options?: { disciplineId?: DisciplineId | 'all'; scrollId?: string }
    ) => {
      if (options?.disciplineId !== undefined) {
        setScheduleFilter(options.disciplineId);
      } else if (page === 'horarios' && currentPage !== 'horarios') {
        setScheduleFilter('all');
      }

      const targetPath = ROUTE_PATHS[page];
      const targetUrl =
        page === 'home' && options?.scrollId && options.scrollId !== 'inicio'
          ? `/#${options.scrollId}`
          : targetPath;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      const pageChanged = currentPage !== page;
      setCurrentPage(page);

      if (page === 'home' && options?.scrollId) {
        window.setTimeout(() => scrollToElement(options.scrollId), pageChanged ? 60 : 0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage, scrollToElement]
  );

  const openFreeTrialModal = (presetDiscipline?: string) => {
    setModalContext({
      mode: 'trial',
      title: 'Agenda tu primera clase gratis',
      discipline: presetDiscipline || 'Box (Principiantes / Todos)',
    });
  };

  const openSlotModal = (slot: ScheduleSlot) => {
    setModalContext({
      mode: 'slot',
      title: `Reservar ${slot.disciplineName}`,
      discipline: slot.disciplineName,
      day: slot.day,
      time: slot.time,
      coach: slot.coach,
    });
  };

  const openPlanModal = (planName: string) => {
    setModalContext({
      mode: 'plan',
      title: 'Activar plan BXO',
      planName,
    });
  };

  const openClassTrialModal = (disciplineName: string) => {
    const matched = DISCIPLINES.find((d) => d.name === disciplineName);
    setModalContext({
      mode: 'trial',
      title: `Probar ${disciplineName}`,
      discipline: matched ? matched.name : disciplineName,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => navigateToPage(page)}
        onBookTrial={() => openFreeTrialModal()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroAndGoals
              onBookTrial={openFreeTrialModal}
              onSelectGoal={(discId) =>
                navigateToPage('horarios', { disciplineId: discId })
              }
              onNavigateClasses={() => navigateToPage('clases')}
            />

            <AboutAndClasses
              mode="both"
              onSelectClassSchedule={(discId) =>
                navigateToPage('horarios', { disciplineId: discId })
              }
              onBookClass={openClassTrialModal}
            />

            <ScheduleHomeTeaser
              onOpenSchedule={(discId) =>
                navigateToPage('horarios', { disciplineId: discId || 'all' })
              }
              onBookTrial={() => openFreeTrialModal()}
            />

            <PlansAndCoaches
              onSelectPlan={openPlanModal}
              onBookTrial={openFreeTrialModal}
            />

            <CommunityReviewsAndTrial />

            <FaqAndContactFooter
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'nosotros' && (
          <>
            <AboutAndClasses
              mode="nosotros"
              onSelectClassSchedule={(discId) =>
                navigateToPage('horarios', { disciplineId: discId })
              }
              onBookClass={openClassTrialModal}
              onBackHome={() => navigateToPage('home')}
            />
            <FaqAndContactFooter
              footerOnly
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'clases' && (
          <>
            <AboutAndClasses
              mode="clases"
              onSelectClassSchedule={(discId) =>
                navigateToPage('horarios', { disciplineId: discId })
              }
              onBookClass={openClassTrialModal}
              onBackHome={() => navigateToPage('home')}
            />
            <FaqAndContactFooter
              footerOnly
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'horarios' && (
          <>
            <WeeklySchedule
              selectedDiscipline={scheduleFilter}
              onChangeDiscipline={setScheduleFilter}
              onReserveSlot={openSlotModal}
              onBookTrial={() => openFreeTrialModal()}
              onBackHome={() => navigateToPage('home')}
            />
            <FaqAndContactFooter
              footerOnly
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'planes' && (
          <>
            <PlansAndCoaches
              standalone
              onSelectPlan={openPlanModal}
              onBookTrial={openFreeTrialModal}
              onBackHome={() => navigateToPage('home')}
            />
            <FaqAndContactFooter
              footerOnly
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'comunidad' && (
          <>
            <CommunityReviewsAndTrial
              standalone
              onBackHome={() => navigateToPage('home')}
              onBookTrial={() => openFreeTrialModal()}
            />
            <FaqAndContactFooter
              footerOnly
              onBookTrial={() => openFreeTrialModal()}
              onNavigate={(route) => navigateToPage(route)}
            />
          </>
        )}

        {currentPage === 'contacto' && (
          <FaqAndContactFooter
            contactStandalone
            onBookTrial={() => openFreeTrialModal()}
            onNavigate={(route) => navigateToPage(route)}
          />
        )}
      </main>

      <FloatingActions onBookTrial={() => openFreeTrialModal()} />

      <BookingModal
        context={modalContext}
        onClose={() => setModalContext(null)}
      />
    </div>
  );
}


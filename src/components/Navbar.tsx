import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BxoOfficialLogo } from './BeeLogo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { BXO_CONTACT } from '../data/bxoData';

export type PageRoute =
  | 'home'
  | 'nosotros'
  | 'clases'
  | 'horarios'
  | 'planes'
  | 'comunidad'
  | 'contacto';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onBookTrial: () => void;
}

const NAV_ITEMS: Array<{ route: PageRoute; path: string; label: string }> = [
  { route: 'nosotros', path: '/nosotros', label: 'Nosotros' },
  { route: 'clases', path: '/clases', label: 'Clases' },
  { route: 'horarios', path: '/horarios', label: 'Horarios' },
  { route: 'planes', path: '/planes', label: 'Planes' },
  { route: 'comunidad', path: '/comunidad', label: 'Comunidad' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onBookTrial,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Layered architectural header: transparent + atmospheric scrim & large logo at top; frosted obsidian glass on scroll */}
      <header
        id="navigation"
        className={`fixed top-0 inset-x-0 z-40 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-[#141413]/88 backdrop-blur-xl border-b border-[#F4B400]/28 shadow-[0_16px_42px_rgba(0,0,0,0.34)]'
            : 'bg-gradient-to-b from-[#141413]/90 via-[#141413]/45 to-transparent border-b border-white/[0.08]'
        }`}
      >
        {/* Top Specular Edge Line */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-40'
          }`}
        />

        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? 'h-16' : 'h-24'
          }`}
        >
          {/* Zone 1: Brand Official Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            aria-label="BXO Boxing Inicio"
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400] rounded group"
          >
            <BxoOfficialLogo
              className={`w-auto transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-90 ${
                scrolled ? 'h-8 sm:h-9' : 'h-13 sm:h-16'
              }`}
              sizes="(max-width: 640px) 160px, 240px"
            />
          </a>

          {/* Zone 2: Dedicated Route Nav Links */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <a
                  key={item.route}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`m-link-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'm-link-active text-[#F4B400] font-semibold'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookTrial}
              className="m-btn hidden sm:inline-flex min-h-[42px] px-5 text-xs sm:text-sm group"
            >
              <span>Agenda gratis</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/25 bg-[#141413]/60 backdrop-blur-md text-white hover:border-[#F4B400] hover:text-[#F4B400] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
          className="fixed inset-0 z-50 bg-[#141413] text-white flex flex-col justify-between p-6 overflow-y-auto apple-panel-in"
        >
          <div className="flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('home');
              }}
            >
              <BxoOfficialLogo className="h-9 w-auto" sizes="160px" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
              className="w-10 h-10 rounded-xl border border-white/20 inline-flex items-center justify-center text-white hover:border-[#F4B400] hover:text-[#F4B400] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="my-auto py-8 space-y-2">
            {[
              { route: 'home' as PageRoute, path: '/', label: 'Inicio' },
              ...NAV_ITEMS,
              { route: 'contacto' as PageRoute, path: '/contacto', label: 'Contacto' },
            ].map((item) => {
              const isActive = currentPage === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      onNavigate(item.route);
                    }}
                    className={`block font-display text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors py-1.5 ${
                      isActive ? 'text-[#F4B400]' : 'text-white hover:text-[#F4B400]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-4 border-t border-white/15 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookTrial();
              }}
              className="m-btn w-full"
            >
              <span>Agenda tu primera clase gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-between text-xs text-[#b8b5ad]">
              <span>{BXO_CONTACT.address}</span>
              <div className="flex items-center gap-4">
                <a
                  href={BXO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram BXO Boxing"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#F4B400]"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>{BXO_CONTACT.instagramHandle}</span>
                </a>
                <a
                  href={BXO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp BXO Boxing"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#F4B400]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

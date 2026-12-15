import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from './Reveal';

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  onBackHome: () => void;
  actions?: React.ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  subtitle,
  onBackHome,
  actions,
}) => {
  return (
    <section className="relative bg-[#141413] text-white pt-28 pb-10 sm:pt-32 sm:pb-14 px-[var(--space-1)] border-b border-white/10 overflow-hidden">
      {/* Subtle architectural warm top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[280px] rounded-full bg-[#F4B400]/[0.06] blur-3xl"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-light uppercase tracking-[0.14em] text-white/70 hover:text-[#F4B400] transition-colors mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al inicio</span>
        </button>

        <Reveal immediate y={10}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              {eyebrow && (
                <p className="text-xs font-light uppercase tracking-[0.15em] text-[#F4B400] mb-2">
                  {eyebrow}
                </p>
              )}
              <h1 className="m-text-2 text-white">{title}</h1>
              <p className="mt-3 m-text-5 text-white/80 max-w-2xl">{subtitle}</p>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

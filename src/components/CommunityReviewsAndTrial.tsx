import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import {
  BXO_CONTACT,
  GALLERY_ITEMS,
  TESTIMONIALS,
} from '../data/bxoData';
import { Reveal } from './Reveal';
import { PageBanner } from './PageBanner';

const GALLERY_CATEGORIES = [
  'Todo',
  'Clases grupales',
  'Funcional y Pesas',
  'Niños y Sparring',
  'Comunidad y Eventos',
];

interface CommunityReviewsAndTrialProps {
  standalone?: boolean;
  onBackHome?: () => void;
  onBookTrial?: () => void;
}

export const CommunityReviewsAndTrial: React.FC<CommunityReviewsAndTrialProps> = ({
  standalone = false,
  onBackHome,
  onBookTrial,
}) => {
  const [galleryFilter, setGalleryFilter] = useState('Todo');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const visiblePhotos =
    galleryFilter === 'Todo'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const currentPhoto = visiblePhotos[activePhotoIdx] || visiblePhotos[0] || GALLERY_ITEMS[0];

  return (
    <>
      {standalone && onBackHome && (
        <PageBanner
          eyebrow="Voces reales y galería · 4.9 / 5.0 en Google"
          title="Comunidad"
          subtitle="Conoce qué es lo que más valoran nuestros alumnos y vive el día a día en San Lucas 230."
          onBackHome={onBackHome}
          actions={
            onBookTrial ? (
              <button type="button" onClick={onBookTrial} className="m-btn group">
                <span>Ven a conocernos gratis</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ) : undefined
          }
        />
      )}

      {/* Opiniones y Testimonios */}
      <section
        id="testimonios"
        className="bg-[#141413] text-white py-[var(--space-2)] px-[var(--space-1)]"
      >
        <div className="max-w-7xl mx-auto">
          <Reveal
            immediate={standalone}
            className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-14"
          >
            <div>
              <h2 className="m-text-3 text-white">Voces BXO</h2>
              <p className="mt-3 m-text-5 text-[#b8b5ad] max-w-xl">
                Le preguntamos a alumnos que partieron desde cero, familias y socios antiguos:{' '}
                <strong className="text-white">“¿Qué es lo que más te gusta de BXO?”</strong>
              </p>
            </div>

            <a
              href={BXO_CONTACT.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
            >
              <div className="flex items-center gap-0.5 text-[#F4B400]" aria-hidden="true">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-semibold text-white tabular-nums">
                4.9 / 5.0 Google Reviews
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-white/75" />
            </a>
          </Reveal>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.2)} immediate={standalone}>
                <li className="h-full rounded-2xl bg-[#22211e] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#F4B400]">
                      {item.tenure} · {item.ageGroup}
                    </p>
                    <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                    <span className="text-xs text-[#b8b5ad]">{item.profile}</span>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Comunidad BXO / Galería con Marco Sticky */}
      <section
        id="comunidad"
        className="bg-white py-[var(--space-2)] px-[var(--space-1)] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-14">
            <div>
              <h2 className="m-text-3 text-[#141413]">Comunidad</h2>
              <p className="mt-3 m-text-5 text-[#5C5B57] max-w-xl">
                Fotografías reales del día a día en San Lucas 230: clases grupales, funcional,
                niños, sparring supervisado y equipo.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar galería por categoría"
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#141413]/15"
            >
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={galleryFilter === cat}
                  onClick={() => {
                    setGalleryFilter(cat);
                    setActivePhotoIdx(0);
                  }}
                  className={`pb-2.5 -mb-[1px] text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                    galleryFilter === cat
                      ? 'border-[#141413] text-[#141413] font-bold'
                      : 'border-transparent text-[#5C5B57] hover:text-[#141413] font-medium'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl overflow-hidden bg-[#F5F4F0] aspect-[4/5] shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
              <img
                key={currentPhoto.id}
                src={currentPhoto.image}
                alt={currentPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover apple-panel-in"
              />
            </div>

            <div className="lg:col-span-7 divide-y divide-[#141413]/15 border-t border-b border-[#141413]/15">
              {visiblePhotos.map((photo, idx) => {
                const isSelected = currentPhoto.id === photo.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    onMouseEnter={() => setActivePhotoIdx(idx)}
                    className={`w-full text-left py-6 px-3 sm:px-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected ? 'bg-[#F5F4F0]' : 'hover:bg-[#F5F4F0]/55'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#5C5B57]">
                        <span className="text-[#C99712]">{photo.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>San Lucas 230</span>
                      </p>
                      <h3 className="m-text-7 text-[#141413]">{photo.title}</h3>
                      <p className="text-sm text-[#5C5B57] leading-relaxed max-w-lg">
                        {photo.caption}
                      </p>
                    </div>
                    <img
                      src={photo.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 lg:hidden"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

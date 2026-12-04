import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldAlert,
  Sparkles,
  DoorOpen,
  BookOpen,
  MapPin,
  Sun,
  Feather,
} from 'lucide-react';
import { PILLARS, type EventChronicle, type MuseumEvent } from '../types/event';
import { EventIllustration } from './EventIllustration';

interface TimelineCardProps {
  event: MuseumEvent;
  chronicle?: EventChronicle;
  side: 'left' | 'right';
  memoryLevel: number;
  isRevealed: boolean;
  cardDegradation: number;
  isSelected: boolean;
  accessibleMode: boolean;
  memoryCost: number;
  onReveal: (event: MuseumEvent) => void;
  onInspect: (event: MuseumEvent) => void;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({
  event,
  chronicle,
  side,
  memoryLevel,
  isRevealed,
  cardDegradation,
  isSelected,
  accessibleMode,
  memoryCost,
  onReveal,
  onInspect,
}) => {
  const pillarMeta = PILLARS[event.pillar];
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  // Révélation architecturale de la porte sur le bord du chemin à mesure que l'on avance
  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const globalErosion = memoryLevel > 65 ? 0 : memoryLevel > 35 ? 1 : 2;
  const effectiveLevel = Math.min(3, Math.max(globalErosion, cardDegradation));

  const displayedDate =
    effectiveLevel === 0
      ? String(event.year)
      : effectiveLevel === 1
      ? `~${event.year} · ${event.approximate_label}`
      : event.approximate_label;

  const displayedTitle =
    effectiveLevel <= 1 ? event.title_full : event.title_faded;

  const displayedSummary =
    effectiveLevel === 0
      ? event.summary_full
      : effectiveLevel === 1
      ? event.summary_faded
      : event.summary_fragment;

  const slideHiddenClass =
    side === 'left'
      ? 'opacity-0 -translate-x-6 translate-y-6'
      : 'opacity-0 translate-x-6 translate-y-6';

  const revealMotionClass =
    accessibleMode || inView
      ? 'opacity-100 translate-x-0 translate-y-0'
      : slideHiddenClass;

  return (
    <div
      ref={cardRef}
      id={`card-${event.id}`}
      className={`relative transition-all duration-700 ease-out ${revealMotionClass}`}
    >
      {/* ÉTAT 1 : PORTE FERMÉE / ENTR'OUVERTE SUR LE BORD DU CHEMIN */}
      {!isRevealed ? (
        <article
          onClick={() => onReveal(event)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onReveal(event);
            }
          }}
          className="group relative cursor-pointer overflow-hidden rounded-t-[140px] rounded-b-3xl border-2 border-[#C8A672] bg-gradient-to-b from-[#EFE2C6] via-[#E5D1AE] to-[#D6BC91] p-6 shadow-lg shadow-[#6B4A23]/15 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B87D2A] hover:shadow-xl hover:shadow-[#B87D2A]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B87D2A]"
        >
          {/* Faisceau doré du savoir filtrant par l'interstice central des deux battants */}
          <div
            aria-hidden="true"
            className="door-seam-glow pointer-events-none absolute inset-y-16 left-1/2 w-[3px] -translate-x-1/2 opacity-75 transition-all duration-500 group-hover:w-[7px] group-hover:opacity-100"
          />

          {/* Moulures des deux battants en bois/pierre sculptée */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-16 top-20 grid grid-cols-2 gap-4 opacity-50"
          >
            <div className="rounded-t-[80px] rounded-b-xl border border-[#8D6538]/45 bg-[#F6EBCE]/35 transition-transform duration-500 group-hover:-translate-x-1" />
            <div className="rounded-t-[80px] rounded-b-xl border border-[#8D6538]/45 bg-[#F6EBCE]/35 transition-transform duration-500 group-hover:translate-x-1" />
          </div>

          {/* Fronton / Linteau gravé */}
          <div className="relative z-10 flex flex-col items-center pt-2 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B88B4A]/50 bg-[#FBF6EA]/90 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E521C]">
              <Sun className="h-3 w-3 text-[#C88E32]" />
              {pillarMeta.galleryWing}
            </span>

            <p className="font-mythic mt-3 text-3xl font-bold tracking-[0.15em] text-[#452B15]">
              {memoryLevel > 45 ? event.year : event.approximate_label}
            </p>

            {chronicle && (
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#705030]">
                <MapPin className="h-3 w-3 text-[#A67128]" />
                {chronicle.location}
              </p>
            )}
          </div>

          {/* Anneaux de bronze de la porte + murmure */}
          <div className="relative z-10 my-7 flex flex-col items-center text-center">
            <div className="flex items-center gap-7">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8A5D2A] bg-[#E8C889] shadow-inner transition-transform duration-300 group-hover:-rotate-12">
                <span className="h-2.5 w-2.5 rounded-full bg-[#6E451B]" />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8A5D2A] bg-[#E8C889] shadow-inner transition-transform duration-300 group-hover:rotate-12">
                <span className="h-2.5 w-2.5 rounded-full bg-[#6E451B]" />
              </span>
            </div>

            <p className="font-poetic mt-5 max-w-sm rounded-2xl bg-[#FBF5E7]/85 px-4 py-2.5 text-lg italic leading-snug text-[#4E331A] shadow-xs backdrop-blur-[2px]">
              « {event.summary_fragment} »
            </p>
          </div>

          {/* Seuil de la porte : invitation à pousser */}
          <div className="relative z-10 flex items-center justify-between rounded-2xl border border-[#C29B62]/60 bg-[#FAF3E4]/95 px-4 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-[#5A3714] transition group-hover:text-[#965B12]">
              <DoorOpen className="h-4 w-4 text-[#B87D24]" />
              Pousser la porte du souvenir
            </span>
            <span className="font-mono text-[11px] font-medium text-[#845E34]">
              −{memoryCost}% mémoire
            </span>
          </div>
        </article>
      ) : (
        /* ÉTAT 2 : PORTE OUVERTE — ALCÔVE LUMINEUSE AVEC ILLUSTRATION & HISTOIRE */
        <article
          className={`relative overflow-hidden rounded-t-[44px] rounded-b-3xl border-2 bg-gradient-to-b from-[#FFFDF7] via-[#FBF5E7] to-[#F3E8D1] p-5 shadow-xl shadow-[#6E4E28]/15 transition-all duration-500 sm:p-6 ${
            accessibleMode ? '' : 'animate-door-unfold'
          } ${
            isSelected
              ? `${pillarMeta.accentColor} ring-2 ring-[#E4B352]/40`
              : 'border-[#CFAF7E]'
          }`}
        >
          {/* Halo solaire discret en haut de l'alcôve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 h-28 w-64 -translate-x-1/2 rounded-full bg-[#F5CF74]/35 blur-2xl"
          />

          {/* En-tête de l'alcôve */}
          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mythic text-sm font-bold tracking-[0.14em] text-[#8B571A]">
                {displayedDate}
              </span>
              {chronicle && (
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#7D5E3C]">
                  <MapPin className="h-3 w-3 text-[#B57B27]" />
                  {chronicle.location}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {event.is_resistance && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#8E4B3B]/35 bg-[#8E4B3B]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#6F2F20]">
                  <ShieldAlert className="h-3 w-3" />
                  Sursaut citoyen
                </span>
              )}
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${pillarMeta.badgeClass}`}
              >
                {pillarMeta.shortLabel}
              </span>
            </div>
          </div>

          {/* Illustration dessinée / animée qui se floute à mesure que la mémoire baisse */}
          <div className="mt-4">
            <EventIllustration
              eventId={event.id}
              memoryLevel={memoryLevel}
              cardDegradation={cardDegradation}
              accessibleMode={accessibleMode}
            />
          </div>

          {/* Titre & récit */}
          <h3 className="font-mythic mt-4 text-lg font-bold leading-snug text-[#2E1C0E]">
            {displayedTitle}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              effectiveLevel >= 2
                ? 'font-poetic text-base italic text-[#6D5033]'
                : 'text-[#4B3420]'
            }`}
          >
            {displayedSummary}
          </p>

          {/* Petite histoire incarnée (s'estompe si mémoire très basse, toujours lisible dans le parchemin) */}
          {chronicle && effectiveLevel <= 1 && (
            <div className="mt-4 rounded-2xl border border-[#DBC39A] bg-[#F7EEDB]/85 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#845622]">
                <Feather className="h-3.5 w-3.5 text-[#BA7E26]" />
                Une histoire dans l’Histoire
              </div>
              <p className="font-poetic mt-1.5 text-[16px] leading-relaxed text-[#3E2A17]">
                {chronicle.story}
              </p>
            </div>
          )}

          {/* Pensée humaniste & enseignement */}
          <div className="mt-4 rounded-2xl border border-[#CFA96D]/60 bg-gradient-to-r from-[#F9EFD7] to-[#F4E4BE] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7D4F15]">
              <Sparkles className="h-3.5 w-3.5 text-[#C28522]" />
              Lumière humaniste
            </div>
            <p className="font-poetic mt-1 text-[16px] font-semibold italic leading-snug text-[#3D2612]">
              {chronicle ? chronicle.humanistThought : event.global_takeaway}
            </p>
          </div>

          {/* Pied de carte : ouvrir la chronique complète */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#DEC8A4] pt-3 text-xs">
            <span className="text-[11px] font-medium text-[#7F603E]">
              {event.is_fictional
                ? 'Uchronie d’espérance (2026–2046)'
                : 'Racine historique'}
            </span>
            <button
              type="button"
              onClick={() => onInspect(event)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B88943]/60 bg-[#4A301A] px-3.5 py-1.5 text-[11px] font-semibold text-[#FBF4E4] transition hover:bg-[#644123]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#F1C76B]" />
              Lire les détails historiques
            </button>
          </div>
        </article>
      )}
    </div>
  );
};

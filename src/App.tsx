import { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Sparkles,
  X,
  Clock,
  ShieldAlert,
  MapPin,
  Feather,
  ScrollText,
  ArrowDown,
  Sun,
} from 'lucide-react';
import { fetchMuseumEvents } from './lib/supabase';
import { playRevealChime, playVisionChord } from './lib/sound';
import { EVENT_CHRONICLES } from './data/eventChronicles';
import { PILLARS, type MuseumEvent, type Pillar } from './types/event';
import { HeaderMemoryBar } from './components/HeaderMemoryBar';
import { TimelineCard } from './components/TimelineCard';
import { GlobalVisionView } from './components/GlobalVisionView';
import { EventIllustration } from './components/EventIllustration';
import { IntroExperience } from './components/IntroExperience';
import { Gallery3DView } from './components/Gallery3DView';

const INITIAL_MEMORY = 100;
const MEMORY_COST_PER_DOOR = 9;

export function App() {
  const [events, setEvents] = useState<MuseumEvent[]>([]);
  const [dataSource, setDataSource] = useState<'supabase' | 'fallback'>('fallback');
  const [loading, setLoading] = useState(true);

  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | 'classic'>('3d');

  const [memoryLevel, setMemoryLevel] = useState<number>(INITIAL_MEMORY);
  const [selectedPillar, setSelectedPillar] = useState<Pillar | 'all'>('all');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [revealOrder, setRevealOrder] = useState<string[]>([]);
  const [modalEvent, setModalEvent] = useState<MuseumEvent | null>(null);

  const [accessibleMode, setAccessibleMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [forceVision, setForceVision] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    fetchMuseumEvents().then(({ events: loadedEvents, source }) => {
      if (!mounted) return;
      setEvents(loadedEvents);
      setDataSource(source);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!modalEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalEvent]);

  // On laisse le visiteur finir de lire le dernier parchemin ouvert avant de basculer sur la Rotonde
  const isVisionMode = forceVision || (memoryLevel <= 0 && modalEvent === null);

  const filteredEvents = useMemo(() => {
    if (selectedPillar === 'all') return events;
    return events.filter((e) => e.pillar === selectedPillar);
  }, [events, selectedPillar]);

  const nextClosedDoor = useMemo(
    () => filteredEvents.find((e) => !revealedIds.has(e.id)) ?? null,
    [filteredEvents, revealedIds]
  );

  const getCardDegradation = (eventId: string): number => {
    const idx = revealOrder.indexOf(eventId);
    if (idx === -1) return 0;
    const stepsSince = revealOrder.length - 1 - idx;
    if (stepsSince >= 6) return 3;
    if (stepsSince >= 4) return 2;
    if (stepsSince >= 2) return 1;
    return 0;
  };

  const handleRevealEvent = (event: MuseumEvent, openModalAfter = false) => {
    const alreadyRevealed = revealedIds.has(event.id);
    if (alreadyRevealed) {
      setSelectedEventId(event.id);
      if (openModalAfter) setModalEvent(event);
      return;
    }

    const nextMemory = Math.max(0, memoryLevel - MEMORY_COST_PER_DOOR);
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(event.id);
      return next;
    });
    setRevealOrder((prev) => [...prev, event.id]);
    setSelectedEventId(event.id);
    setMemoryLevel(nextMemory);

    if (openModalAfter) {
      // Laisse un court instant pour voir les battants 3D s'ouvrir avant d'afficher le parchemin
      window.setTimeout(() => {
        setModalEvent(event);
      }, 360);
    }

    if (soundEnabled) {
      if (nextMemory <= 0) {
        playVisionChord();
      } else {
        playRevealChime();
      }
    }
  };

  const handleWalkToNextDoor = () => {
    if (!nextClosedDoor) return;
    const el = document.getElementById(`card-${nextClosedDoor.id}`);
    el?.scrollIntoView({
      behavior: accessibleMode ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const handleTriggerVision = () => {
    setModalEvent(null);
    setForceVision(true);
    if (soundEnabled) playVisionChord();
  };

  const handleReset = () => {
    setMemoryLevel(INITIAL_MEMORY);
    setRevealedIds(new Set());
    setRevealOrder([]);
    setSelectedEventId(null);
    setModalEvent(null);
    setSelectedPillar('all');
    setForceVision(false);
    window.scrollTo({ top: 0, behavior: accessibleMode ? 'auto' : 'smooth' });
  };

  const modalChronicle = modalEvent ? EVENT_CHRONICLES[modalEvent.id] : undefined;

  return (
    <div
      className={`relative min-h-screen overflow-x-clip text-[#352315] selection:bg-[#E7BA5A]/40 selection:text-[#2D1A0B] ${
        accessibleMode ? 'accessible-mode' : ''
      }`}
    >
      {/* Cinématique d'ouverture : prompt "evil" -> 2046 -> retour 2026 -> grandes portes battantes */}
      {showIntro && (
        <IntroExperience
          soundEnabled={soundEnabled}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Architecture lumineuse d'arrière-plan */}
      <div
        aria-hidden="true"
        className="marble-grain pointer-events-none fixed inset-0 -z-20"
      />
      {!accessibleMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="sunbeam-shaft svg-sunbeam absolute -top-12 left-[14%] h-[92vh] w-56 -rotate-12 blur-2xl" />
          <div
            className="sunbeam-shaft svg-sunbeam absolute -top-16 left-[48%] h-[96vh] w-72 -translate-x-1/2 blur-3xl"
            style={{ animationDelay: '1.8s' }}
          />
          <div
            className="sunbeam-shaft svg-sunbeam absolute -top-12 right-[12%] h-[92vh] w-56 rotate-12 blur-2xl"
            style={{ animationDelay: '3.2s' }}
          />
        </div>
      )}

      <HeaderMemoryBar
        memoryLevel={memoryLevel}
        revealedCount={revealedIds.size}
        totalCount={events.length}
        selectedPillar={selectedPillar}
        onSelectPillar={setSelectedPillar}
        viewMode={viewMode}
        onToggleViewMode={() =>
          setViewMode((mode) => (mode === '3d' ? 'classic' : '3d'))
        }
        onReplayIntro={() => setShowIntro(true)}
        accessibleMode={accessibleMode}
        onToggleAccessibleMode={() => setAccessibleMode((v) => !v)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onTriggerVision={handleTriggerVision}
        onReset={handleReset}
        dataSource={dataSource}
        isVisionMode={isVisionMode}
      />

      {loading ? (
        <div className="flex h-72 items-center justify-center">
          <p className="font-poetic text-xl italic text-[#73522E]">
            Ouverture des verrières de la Grande Galerie…
          </p>
        </div>
      ) : isVisionMode ? (
        <GlobalVisionView
          events={events}
          revealedIds={revealedIds}
          onReset={handleReset}
        />
      ) : viewMode === '3d' ? (
        /* VUE 3D PRINCIPALE : GRANDE NEF NAVIGABLE AU CURSEUR */
        <Gallery3DView
          events={filteredEvents}
          memoryLevel={memoryLevel}
          revealedIds={revealedIds}
          accessibleMode={accessibleMode}
          memoryCost={MEMORY_COST_PER_DOOR}
          onSelectDoor={(evt) => handleRevealEvent(evt, true)}
          onTriggerVision={handleTriggerVision}
        />
      ) : (
        /* VUE CLASSIQUE : ALLÉE CENTRALE SCROLLABLE AVEC PORTES SUR LES CÔTÉS */
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-8">
          <section className="relative mx-auto mb-14 max-w-4xl overflow-hidden rounded-t-[90px] rounded-b-3xl border-2 border-[#D2B484] bg-gradient-to-b from-[#FFFDF7]/95 via-[#FBF4E3]/95 to-[#F3E5CA]/95 px-6 py-9 text-center shadow-xl shadow-[#7D5B2F]/12 sm:px-10 sm:py-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#F5CD70]/45 blur-3xl"
            />
            <div className="relative inline-flex items-center gap-2 rounded-full border border-[#CFA25B]/60 bg-[#FAF0D7] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#835319]">
              <Sun className="h-3.5 w-3.5 text-[#C88E32]" />
              Seuil de la Grande Galerie
            </div>
            <h2 className="font-mythic relative mt-4 text-2xl font-bold tracking-wide text-[#2F1D0E] sm:text-4xl">
              Avancez dans le chemin des lumières
            </h2>
            <p className="font-poetic relative mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-[#4C341F] sm:text-xl">
              De chaque côté de l’allée se dressent les portes de ce que notre
              voyageuse a vu entre <strong>2006 et 2046</strong>. Poussez-les
              avant que ses souvenirs ne se voilent d’or et de brume.
            </p>
            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
              {nextClosedDoor && (
                <button
                  type="button"
                  onClick={handleWalkToNextDoor}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B3019] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FBF5E6] shadow-md transition hover:bg-[#664123]"
                >
                  <ArrowDown className="h-4 w-4 text-[#F2C668]" />
                  Avancer vers la porte de {nextClosedDoor.year}
                </button>
              )}
              <button
                type="button"
                onClick={handleTriggerVision}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5964C] bg-[#FAF0D8] px-5 py-2.5 text-xs font-semibold text-[#5E3A14] transition hover:bg-[#F3E2BA]"
              >
                <Compass className="h-4 w-4 text-[#B57B24]" />
                Aller à la Rotonde de 2046
              </button>
            </div>
          </section>

          <div className="relative">
            <div
              aria-hidden="true"
              className="gallery-walkway pointer-events-none absolute bottom-6 left-4 top-0 w-1.5 rounded-full lg:left-1/2 lg:w-3 lg:-translate-x-1/2"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-1/2 top-0 hidden w-9 -translate-x-1/2 border-x border-dashed border-[#C7A46D]/45 lg:block"
            />

            <div className="space-y-12 lg:space-y-16">
              {filteredEvents.map((event, index) => {
                const side: 'left' | 'right' = index % 2 === 0 ? 'left' : 'right';
                const revealed = revealedIds.has(event.id);
                const chronicle = EVENT_CHRONICLES[event.id];

                return (
                  <div
                    key={event.id}
                    className="relative grid grid-cols-1 items-center gap-6 pl-10 lg:grid-cols-[1fr_92px_1fr] lg:gap-0 lg:pl-0"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute left-1 top-8 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm lg:hidden ${
                        revealed
                          ? 'border-[#B67A22] bg-[#F5CD6D] text-[#45280B]'
                          : 'border-[#C9AA79] bg-[#FBF6EA] text-[#8E6939]'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-current" />
                    </div>

                    <div className={side === 'left' ? 'lg:pr-8' : 'hidden lg:block lg:pr-8'}>
                      {side === 'left' && (
                        <TimelineCard
                          event={event}
                          chronicle={chronicle}
                          side="left"
                          memoryLevel={memoryLevel}
                          isRevealed={revealed}
                          cardDegradation={getCardDegradation(event.id)}
                          isSelected={selectedEventId === event.id}
                          accessibleMode={accessibleMode}
                          memoryCost={MEMORY_COST_PER_DOOR}
                          onReveal={(ev) => handleRevealEvent(ev, false)}
                          onInspect={setModalEvent}
                        />
                      )}
                    </div>

                    <div className="relative hidden flex-col items-center justify-center lg:flex">
                      <div
                        aria-hidden="true"
                        className={`absolute top-1/2 h-0.5 w-10 -translate-y-1/2 bg-gradient-to-r ${
                          side === 'left'
                            ? 'right-1/2 from-[#C69C5D] to-[#E6BE6C]'
                            : 'left-1/2 from-[#E6BE6C] to-[#C69C5D]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          revealed ? setModalEvent(event) : handleRevealEvent(event, false)
                        }
                        className={`font-mythic relative z-10 flex h-14 w-14 cursor-pointer flex-col items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-transform hover:scale-110 ${
                          revealed
                            ? 'border-[#B67A22] bg-gradient-to-b from-[#FCE6A6] to-[#E9BC5B] text-[#3F240A]'
                            : 'border-[#C7A674] bg-[#FBF5E6] text-[#6B4A26] hover:border-[#B67A22]'
                        }`}
                      >
                        <span>{memoryLevel > 45 ? event.year : '✦'}</span>
                      </button>
                    </div>

                    <div className={side === 'right' ? 'lg:pl-8' : 'hidden lg:block lg:pl-8'}>
                      {side === 'right' && (
                        <TimelineCard
                          event={event}
                          chronicle={chronicle}
                          side="right"
                          memoryLevel={memoryLevel}
                          isRevealed={revealed}
                          cardDegradation={getCardDegradation(event.id)}
                          isSelected={selectedEventId === event.id}
                          accessibleMode={accessibleMode}
                          memoryCost={MEMORY_COST_PER_DOOR}
                          onReveal={(ev) => handleRevealEvent(ev, false)}
                          onInspect={setModalEvent}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative mt-16 flex flex-col items-center text-center">
              <div className="rounded-3xl border-2 border-[#CFA96D] bg-gradient-to-b from-[#FFFDF7] to-[#F3E4C6] px-8 py-7 shadow-lg shadow-[#7A572B]/15">
                <Sun className="mx-auto h-8 w-8 text-[#C88E32]" />
                <h3 className="font-mythic mt-2 text-xl font-bold text-[#2F1D0E]">
                  Au bout de l’allée : la Rotonde de 2046
                </h3>
                <button
                  type="button"
                  onClick={handleTriggerVision}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B3019] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#FBF5E6] shadow-md transition hover:bg-[#664123]"
                >
                  <Sparkles className="h-4 w-4 text-[#F2C668]" />
                  Entrer dans la Rotonde finale
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Parchemin d'archive complet (ouvert au clic d'une porte 3D ou en vue classique) */}
      {modalEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#23160B]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chronicle-modal-title"
          onClick={() => setModalEvent(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#CFA96D] bg-gradient-to-b from-[#FFFDF7] via-[#FBF4E4] to-[#F3E5CA] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalEvent(null)}
              aria-label="Fermer le parchemin"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CFAF80] bg-[#FAF2E1] text-[#5C3D1F] transition hover:bg-[#EFE0C2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="font-mythic inline-flex items-center gap-1.5 text-sm font-bold text-[#8A561A]">
                <Clock className="h-4 w-4 text-[#C28626]" />
                {memoryLevel > 45
                  ? `${modalEvent.year} · ${modalEvent.approximate_label}`
                  : modalEvent.approximate_label}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  PILLARS[modalEvent.pillar].badgeClass
                }`}
              >
                {PILLARS[modalEvent.pillar].label}
              </span>
              {modalEvent.is_resistance && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#8E4B3B]/35 bg-[#8E4B3B]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#6F2F20]">
                  <ShieldAlert className="h-3 w-3" />
                  Sursaut citoyen
                </span>
              )}
            </div>

            {modalChronicle && (
              <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#7B5B38]">
                <MapPin className="h-3.5 w-3.5 text-[#B57B24]" />
                {modalChronicle.location}
              </p>
            )}

            <h2
              id="chronicle-modal-title"
              className="font-mythic mt-3 text-xl font-bold leading-snug text-[#2E1C0E] sm:text-2xl"
            >
              {memoryLevel > 25 ? modalEvent.title_full : modalEvent.title_faded}
            </h2>

            {/* Illustration animée dont la netteté diminue avec la mémoire */}
            <div className="mt-4">
              <EventIllustration
                eventId={modalEvent.id}
                memoryLevel={memoryLevel}
                cardDegradation={getCardDegradation(modalEvent.id)}
                accessibleMode={accessibleMode}
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#46301D] sm:text-base">
              {memoryLevel > 45
                ? modalEvent.summary_full
                : memoryLevel > 20
                ? modalEvent.summary_faded
                : modalEvent.summary_fragment}
            </p>

            {modalChronicle && (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-[#DBC39A] bg-[#F8EFE0] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#83541D]">
                    <Feather className="h-3.5 w-3.5 text-[#BA7E26]" />
                    Ce qu’elle a vu en 2046
                  </div>
                  <p className="font-poetic mt-1.5 text-lg leading-relaxed text-[#3B2714]">
                    {modalChronicle.story}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D8C098] bg-[#FCF7EC] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#5F4529]">
                    <ScrollText className="h-3.5 w-3.5 text-[#9C6C2B]" />
                    Détails historiques & repères
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#49331F]">
                    {modalChronicle.historicalDetails}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 rounded-2xl border border-[#CCA465] bg-gradient-to-r from-[#F9EED4] to-[#F3E1B7] p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7B4D14]">
                <Sparkles className="h-3.5 w-3.5 text-[#C28522]" />
                Espérance humaniste
              </div>
              {modalChronicle && (
                <p className="font-poetic mt-1.5 text-lg font-semibold italic text-[#3A230F]">
                  {modalChronicle.humanistThought}
                </p>
              )}
              <p className="mt-2 text-sm text-[#4F361F]">
                {modalEvent.global_takeaway}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

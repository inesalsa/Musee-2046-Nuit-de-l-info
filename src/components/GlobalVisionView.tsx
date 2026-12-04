import React from 'react';
import { Sun, RotateCcw, Sparkles, Star, Landmark } from 'lucide-react';
import { PILLARS, type MuseumEvent, type Pillar } from '../types/event';

interface GlobalVisionViewProps {
  events: MuseumEvent[];
  revealedIds: Set<string>;
  onReset: () => void;
}

export const GlobalVisionView: React.FC<GlobalVisionViewProps> = ({
  events,
  revealedIds,
  onReset,
}) => {
  const pillarsOrder: Pillar[] = [
    'politique_economie',
    'sciences_ia',
    'fac_resistance',
    'ecologie_lowtech',
  ];

  const counts: Record<Pillar, number> = {
    politique_economie: 0,
    sciences_ia: 0,
    fac_resistance: 0,
    ecologie_lowtech: 0,
  };

  events.forEach((evt) => {
    if (revealedIds.has(evt.id)) {
      counts[evt.pillar] += 1;
    }
  });

  const dominantPillar = pillarsOrder.reduce<Pillar | null>((best, key) => {
    if (counts[key] === 0) return best;
    if (!best || counts[key] > counts[best]) return key;
    return best;
  }, null);

  const archetypeTitle = dominantPillar
    ? PILLARS[dominantPillar].archetypeName
    : 'Pèlerin des Lumières';

  const archetypeQuote = dominantPillar
    ? PILLARS[dominantPillar].archetypeQuote
    : 'Vous avez contemplé la nef entière d’un seul regard : la confiance lucide en l’intelligence humaine demeure votre boussole.';

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="relative overflow-hidden rounded-t-[120px] rounded-b-[2rem] border-2 border-[#CFA96D] bg-gradient-to-b from-[#FFFDF7] via-[#FBF4E4] to-[#F1E2C4] p-7 shadow-2xl shadow-[#755329]/20 sm:p-12">
        {/* Oculus solaire de la Rotonde */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F5CD6D]/45 blur-3xl"
        />

        <div className="relative text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C69545]/50 bg-[#F7E8C5] px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7D4F15]">
            <Sun className="h-4 w-4 text-[#C28422]" />
            La Rotonde de 2046 • Mémoire dissoute en lumière
          </div>

          <h2 className="font-mythic mt-5 text-2xl font-bold text-[#2E1C0E] sm:text-4xl">
            Vision Globale d’une Humanité Debout
          </h2>

          <p className="font-poetic mx-auto mt-4 max-w-3xl text-xl leading-relaxed text-[#4C341F] sm:text-2xl">
            Les dates exactes et les contours des fresques viennent de se fondre
            dans la lumière dorée de la galerie. Pourtant, l’essentiel ne s’efface
            jamais : face aux vertiges de son siècle, l’Humanité a choisi la
            dignité, le partage du savoir et la fraternité.
          </p>
        </div>

        {/* Empreinte humaniste du visiteur */}
        <div className="relative mt-8 rounded-3xl border border-[#CFA96F] bg-[#FAF1DE]/90 p-6 shadow-inner shadow-[#9A7139]/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8F5B1B]">
              <Landmark className="h-3.5 w-3.5 text-[#C28522]" />
              Empreinte de votre promenade
            </span>
            <span className="rounded-full border border-[#C9A060] bg-[#FFFDF8] px-3 py-0.5 text-xs font-semibold text-[#6E491E]">
              {revealedIds.size} / {events.length} portes ouvertes
            </span>
          </div>
          <h3 className="font-mythic mt-2 text-2xl font-bold text-[#352010]">
            {archetypeTitle}
          </h3>
          <p className="font-poetic mt-1.5 text-lg italic text-[#5B4026]">
            {archetypeQuote}
          </p>
        </div>

        {/* Les 4 ailes de sagesse */}
        <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
          {pillarsOrder.map((pillarKey) => {
            const meta = PILLARS[pillarKey];
            const pillarEvents = events.filter((e) => e.pillar === pillarKey);

            return (
              <div
                key={pillarKey}
                className="rounded-2xl border border-[#D8BE95] bg-[#FFFDF8]/85 p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#7C5D3B]">
                    {counts[pillarKey]}/{pillarEvents.length} portes
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[#422D1A]">
                  {pillarEvents.map((evt) => {
                    const unveiled = revealedIds.has(evt.id);
                    return (
                      <li key={evt.id} className="flex items-start gap-2">
                        {unveiled ? (
                          <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#D59932] text-[#B07418]" />
                        ) : (
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B7986C]" />
                        )}
                        <span
                          className={
                            unveiled ? 'font-medium text-[#2F1D0E]' : 'text-[#74593C]'
                          }
                        >
                          {evt.global_takeaway}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="relative mt-9 flex flex-col items-center justify-between gap-4 border-t border-[#D8BE95] pt-6 sm:flex-row">
          <p className="font-poetic text-lg italic text-[#5F4327]">
            « Rien de ce qui est humain ne nous est étranger » — prêt à parcourir la galerie à nouveau ?
          </p>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B3019] px-6 py-3 text-sm font-semibold text-[#FBF5E6] shadow-md shadow-[#4B3019]/25 transition hover:bg-[#664122]"
          >
            <RotateCcw className="h-4 w-4 text-[#F2C668]" />
            Retourner le sablier et recommencer
          </button>
        </div>
      </div>
    </section>
  );
};

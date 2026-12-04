import React from 'react';
import {
  Hourglass,
  Eye,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  Database,
  Landmark,
  Box,
  LayoutList,
  PlayCircle,
} from 'lucide-react';
import { PILLARS, type Pillar } from '../types/event';

interface HeaderMemoryBarProps {
  memoryLevel: number;
  revealedCount: number;
  totalCount: number;
  selectedPillar: Pillar | 'all';
  onSelectPillar: (pillar: Pillar | 'all') => void;
  viewMode: '3d' | 'classic';
  onToggleViewMode: () => void;
  onReplayIntro: () => void;
  accessibleMode: boolean;
  onToggleAccessibleMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onTriggerVision: () => void;
  onReset: () => void;
  dataSource: 'supabase' | 'fallback';
  isVisionMode: boolean;
}

export const HeaderMemoryBar: React.FC<HeaderMemoryBarProps> = ({
  memoryLevel,
  revealedCount,
  totalCount,
  selectedPillar,
  onSelectPillar,
  viewMode,
  onToggleViewMode,
  onReplayIntro,
  accessibleMode,
  onToggleAccessibleMode,
  soundEnabled,
  onToggleSound,
  onTriggerVision,
  onReset,
  dataSource,
  isVisionMode,
}) => {
  const getMemoryGradient = () => {
    if (memoryLevel > 60) {
      return 'bg-gradient-to-r from-[#C88E32] via-[#E5B454] to-[#F1CE79]';
    }
    if (memoryLevel > 30) {
      return 'bg-gradient-to-r from-[#B46B38] via-[#CF8D44] to-[#E3B469]';
    }
    return 'bg-gradient-to-r from-[#8E3F2F] via-[#B45E3E] to-[#C8895C]';
  };

  const getMemoryStatusText = () => {
    if (memoryLevel > 70) return 'Lumière claire : chaque fresque rayonne en mémoire';
    if (memoryLevel > 45) return 'Les contours s’adoucissent dans une brume dorée…';
    if (memoryLevel > 20) return 'Les images s’estompent ; seuls demeurent les récits…';
    return 'Le sablier touche à son terme : la grande vision s’ouvre';
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#D2B990]/80 bg-[#FBF6EA]/92 shadow-sm shadow-[#7D5B30]/10 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F6024]">
              <span className="inline-flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-[#C88E32]" />
                Galerie des Lumières d’Avenir • 2006–2046
              </span>
              {dataSource === 'supabase' && (
                <>
                  <span className="text-[#B8986A]">✦</span>
                  <span className="inline-flex items-center gap-1 text-[#705030]">
                    <Database className="h-3 w-3" />
                    Archive vivante
                  </span>
                </>
              )}
            </div>
            <h1 className="font-mythic mt-0.5 text-xl font-bold tracking-wide text-[#332011] sm:text-2xl">
              Musée des Mondes Advenus
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {!isVisionMode && (
              <button
                type="button"
                onClick={onToggleViewMode}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B87E29]/60 bg-[#4B3019] px-3 py-1.5 text-xs font-semibold text-[#FBF5E6] shadow-xs transition hover:bg-[#664123]"
                title="Basculer entre la Nef 3D navigable au curseur et la Galerie classique"
              >
                {viewMode === '3d' ? (
                  <>
                    <LayoutList className="h-3.5 w-3.5 text-[#F2C668]" />
                    Vue classique
                  </>
                ) : (
                  <>
                    <Box className="h-3.5 w-3.5 text-[#F2C668]" />
                    Galerie 3D
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4BC96] bg-[#F5ECDB] px-3 py-1.5 text-xs font-medium text-[#5E3E1E] transition hover:border-[#B8925C] hover:bg-[#EFE0C2]"
              title="Revoir l'animation d'ouverture et les grandes portes"
            >
              <PlayCircle className="h-3.5 w-3.5 text-[#A86F1E]" />
              Intro
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                soundEnabled
                  ? 'border-[#C88E32]/60 bg-[#F4E3BE] text-[#694213]'
                  : 'border-[#D4BC96] bg-[#F5ECDB] text-[#6B5035] hover:border-[#B8925C]'
              }`}
              title="Activer ou couper les carillons"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#A86F1E]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              {soundEnabled ? 'Son' : 'Muet'}
            </button>

            <button
              type="button"
              onClick={onToggleAccessibleMode}
              aria-pressed={accessibleMode}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                accessibleMode
                  ? 'border-[#4F7347]/60 bg-[#E3ECDC] text-[#2B4825]'
                  : 'border-[#D4BC96] bg-[#F5ECDB] text-[#6B5035] hover:border-[#B8925C]'
              }`}
              title="Désactive le flou progressif et les animations tout en conservant le récit"
            >
              <Eye className="h-3.5 w-3.5" />
              {accessibleMode ? 'Net' : 'Mode clair'}
            </button>

            {!isVisionMode && (
              <button
                type="button"
                onClick={onTriggerVision}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B87E29]/55 bg-gradient-to-r from-[#F3DFB4] to-[#EED299] px-3 py-1.5 text-xs font-semibold text-[#4B2D0C] shadow-xs transition hover:from-[#F6E6C2] hover:to-[#F1D8A4]"
              >
                <Landmark className="h-3.5 w-3.5 text-[#9A6318]" />
                Rotonde 2046
              </button>
            )}

            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CFAF82] bg-[#FAF4E8] px-3 py-1.5 text-xs font-medium text-[#5A3D22] transition hover:border-[#9E7542] hover:bg-[#F3E8D2]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Sablier de mémoire du voyageur */}
        <div className="mt-2.5 rounded-2xl border border-[#D8C19B] bg-[#F4EAD6]/85 px-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#422B17]">
                <Hourglass className="h-4 w-4 text-[#B57A24]" />
                Mémoire de la voyageuse :{' '}
                <strong className="font-mono text-[#7C4C12]">{memoryLevel}%</strong>
              </span>
              <span className="rounded-full border border-[#CFAF80] bg-[#FBF6EA] px-2.5 py-0.5 text-[11px] font-medium text-[#6B4A28]">
                {revealedCount} / {totalCount} portes ouvertes
              </span>
            </div>
            <span className="font-poetic text-sm italic text-[#6D4F32]">
              {getMemoryStatusText()}
            </span>
          </div>
          <div
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E5D5B8] ring-1 ring-[#C9AE82]/50"
            role="progressbar"
            aria-valuenow={memoryLevel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Niveau de clarté de la mémoire"
          >
            <div
              className={`h-full rounded-full transition-all duration-700 ${getMemoryGradient()}`}
              style={{ width: `${memoryLevel}%` }}
            />
          </div>
        </div>

        {/* Ailes du musée */}
        {!isVisionMode && (
          <nav
            aria-label="Filtrer par aile du musée"
            className="mt-2 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => onSelectPillar('all')}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedPillar === 'all'
                  ? 'bg-[#4B311B] text-[#FBF5E6] shadow-xs'
                  : 'border border-[#D5BE97] bg-[#FBF5E9] text-[#65492D] hover:border-[#B68E55] hover:text-[#332011]'
              }`}
            >
              ✦ Toute la Galerie
            </button>
            {(Object.keys(PILLARS) as Pillar[]).map((key) => {
              const meta = PILLARS[key];
              const active = selectedPillar === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectPillar(key)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? `${meta.badgeClass} font-semibold shadow-xs`
                      : 'border-[#D8C29D] bg-[#FAF3E5] text-[#6B4E31] hover:border-[#B8935B] hover:text-[#352315]'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};

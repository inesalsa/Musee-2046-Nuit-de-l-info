import React, { useEffect, useState } from 'react';
import {
  Terminal,
  Sparkles,
  ArrowRight,
  DoorOpen,
  SkipForward,
  Sun,
  Hourglass,
} from 'lucide-react';
import { playGrandDoorsOpen, playPortalWarp } from '../lib/sound';

interface IntroExperienceProps {
  soundEnabled: boolean;
  onComplete: () => void;
}

type IntroPhase = 'prompt' | 'leap' | 'return' | 'doors';

const EVIL_PROMPT_TEXT =
  './oracle_ia --override-time --mode=evil "Montre-moi la chute de l\'humanité... ou prouve-moi qu\'elle mérite encore d\'espérer !"';

// Avatar simple et chaleureux d'une jeune étudiante curieuse
const CuriousStudentAvatar: React.FC<{ mood: 'curious' | 'amazed' | 'hopeful' }> = ({
  mood,
}) => (
  <svg
    viewBox="0 0 140 140"
    className="h-28 w-28 shrink-0 drop-shadow-md sm:h-32 sm:w-32"
    role="img"
    aria-label="Avatar de la jeune étudiante curieuse"
  >
    {/* Halo solaire doux */}
    <circle cx="70" cy="70" r="64" fill="#F8E7C0" stroke="#C89340" strokeWidth="2.5" />
    {/* Chignon & crayon glissé dans les cheveux */}
    <circle cx="70" cy="27" r="15" fill="#4B2F1D" />
    <line
      x1="54"
      y1="21"
      x2="88"
      y2="31"
      stroke="#D99838"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    {/* Cheveux ondulés encadrant le visage */}
    <path
      d="M38 66 Q36 34 70 32 Q104 34 102 66 Q98 92 92 98 L48 98 Q42 92 38 66 Z"
      fill="#563622"
    />
    {/* Épaules / pull beige-terracotta */}
    <path
      d="M32 128 Q42 98 70 98 Q98 98 108 128 Z"
      fill="#A85B3C"
      stroke="#5C321E"
      strokeWidth="2"
    />
    {/* Col chemise */}
    <path d="M58 99 L70 110 L82 99" fill="#FBF4E4" stroke="#6E472A" strokeWidth="1.5" />
    {/* Visage */}
    <ellipse cx="70" cy="68" r="24" rx="23" ry="25" fill="#F3D2B3" stroke="#6E4A2E" strokeWidth="1.8" />
    {/* Frange douce */}
    <path d="M47 60 Q58 44 74 52 Q86 44 93 60 Q84 52 72 56 Q58 51 47 60 Z" fill="#4B2F1D" />
    {/* Lunettes rondes de curieuse */}
    <circle cx="60" cy="68" r="8.5" fill="#FFFDF6" fillOpacity="0.45" stroke="#5E3C20" strokeWidth="2" />
    <circle cx="80" cy="68" r="8.5" fill="#FFFDF6" fillOpacity="0.45" stroke="#5E3C20" strokeWidth="2" />
    <line x1="68.5" y1="68" x2="71.5" y2="68" stroke="#5E3C20" strokeWidth="2" />
    {/* Yeux pétillants */}
    <circle cx="60" cy="68" r={mood === 'amazed' ? 3.2 : 2.6} fill="#362012" />
    <circle cx="80" cy="68" r={mood === 'amazed' ? 3.2 : 2.6} fill="#362012" />
    <circle cx="61.2" cy="66.8" r="1" fill="#FFFDF8" />
    <circle cx="81.2" cy="66.8" r="1" fill="#FFFDF8" />
    {/* Expression */}
    {mood === 'curious' && (
      <path d="M64 81 Q70 84 77 79" fill="none" stroke="#6E4026" strokeWidth="2" strokeLinecap="round" />
    )}
    {mood === 'amazed' && (
      <ellipse cx="70" cy="82" rx="4" ry="4.5" fill="#7D4329" />
    )}
    {mood === 'hopeful' && (
      <path d="M62 79 Q70 87 78 79" fill="none" stroke="#6E4026" strokeWidth="2.2" strokeLinecap="round" />
    )}
    {/* Petites joues rosées */}
    <circle cx="53" cy="76" r="3.5" fill="#D98A6C" opacity="0.45" />
    <circle cx="87" cy="76" r="3.5" fill="#D98A6C" opacity="0.45" />
  </svg>
);

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  soundEnabled,
  onComplete,
}) => {
  const [phase, setPhase] = useState<IntroPhase>('prompt');
  const [typedLength, setTypedLength] = useState(0);
  const [displayYear, setDisplayYear] = useState(2026);
  const [doorsOpen, setDoorsOpen] = useState(false);

  // Frappe progressive du prompt "evil"
  useEffect(() => {
    if (phase !== 'prompt') return;
    if (typedLength >= EVIL_PROMPT_TEXT.length) return;
    const timer = window.setTimeout(() => {
      setTypedLength((n) => Math.min(EVIL_PROMPT_TEXT.length, n + 2));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [phase, typedLength]);

  // Animation de compteur 2026 -> 2046 lors du saut temporel
  useEffect(() => {
    if (phase !== 'leap') return;
    setDisplayYear(2026);
    const interval = window.setInterval(() => {
      setDisplayYear((yr) => {
        if (yr >= 2046) {
          window.clearInterval(interval);
          return 2046;
        }
        return yr + 1;
      });
    }, 55);
    return () => window.clearInterval(interval);
  }, [phase]);

  // Ouverture automatique des grandes portes battantes puis entrée dans la galerie 3D
  useEffect(() => {
    if (phase !== 'doors') return;
    const openTimer = window.setTimeout(() => {
      setDoorsOpen(true);
      if (soundEnabled) playGrandDoorsOpen();
    }, 180);

    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, 1950);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(finishTimer);
    };
  }, [phase, soundEnabled, onComplete]);

  const handleLaunchEvilPrompt = () => {
    if (soundEnabled) playPortalWarp();
    setPhase('leap');
  };

  const handleReturnTo2026 = () => {
    if (soundEnabled) playPortalWarp();
    setPhase('return');
  };

  const handleEnterGrandDoors = () => {
    setPhase('doors');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F5ECDA] text-[#352315]">
      {/* Fond lumineux commun */}
      <div
        aria-hidden="true"
        className="marble-grain pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="sunbeam-shaft svg-sunbeam pointer-events-none absolute -top-10 left-1/2 h-[100vh] w-[420px] -translate-x-1/2 blur-3xl"
      />

      {/* Bouton discret Passer l'introduction */}
      {phase !== 'doors' && (
        <button
          type="button"
          onClick={onComplete}
          className="absolute right-5 top-5 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C9AA7A] bg-[#FBF5E8]/90 px-4 py-1.5 text-xs font-semibold text-[#5E3E1E] shadow-xs transition hover:bg-[#F3E5C8]"
        >
          <SkipForward className="h-3.5 w-3.5" />
          Entrer directement
        </button>
      )}

      {/* ACTE 1 : 2026 — L'étudiante curieuse tape son prompt "evil" */}
      {phase === 'prompt' && (
        <div className="relative z-10 mx-4 w-full max-w-2xl rounded-3xl border-2 border-[#CFA96E] bg-gradient-to-b from-[#FFFDF7] via-[#FBF3E2] to-[#F2E3C5] p-6 shadow-2xl shadow-[#6D4D26]/20 sm:p-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <CuriousStudentAvatar mood="curious" />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7933E]/50 bg-[#F7E7C2] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#805016]">
                <Terminal className="h-3.5 w-3.5 text-[#B87A1F]" />
                2026 • 3h42 du matin
              </span>
              <h2 className="font-mythic mt-2 text-2xl font-bold text-[#2F1D0E]">
                Un prompt un peu trop audacieux…
              </h2>
              <p className="font-poetic mt-1 text-lg leading-snug text-[#533922]">
                Seule dans un laboratoire endormi, une jeune étudiante curieuse
                décide de provoquer une mystérieuse IA expérimentale avec un
                prompt volontairement malicieux :
              </p>
            </div>
          </div>

          {/* Terminal contrasté façon encre sépia/ébène */}
          <div className="mt-5 rounded-2xl border border-[#8A663B] bg-[#25190F] p-4 font-mono text-xs text-[#F5DC9C] shadow-inner sm:text-sm">
            <div className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#C49D62]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C95C42]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E3B24D]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#68965E]" />
              <span className="ml-2">chronos-lab://terminal</span>
            </div>
            <p className="min-h-[3.5rem] leading-relaxed">
              <span className="text-[#E3A942]">$ </span>
              {EVIL_PROMPT_TEXT.slice(0, typedLength)}
              <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#F4C864] align-middle" />
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-poetic text-sm italic text-[#7B5A37]">
              « Après tout, qu’est-ce qui pourrait bien arriver ? »
            </span>
            <button
              type="button"
              onClick={handleLaunchEvilPrompt}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B3019] px-6 py-3 text-xs font-semibold tracking-wide text-[#FBF5E6] shadow-md transition hover:bg-[#664122]"
            >
              <Sparkles className="h-4 w-4 text-[#F3C666]" />
              Exécuter le prompt
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ACTE 2 : PROPULSION EN 2046 */}
      {phase === 'leap' && (
        <div className="relative z-10 mx-4 w-full max-w-2xl rounded-t-[90px] rounded-b-3xl border-2 border-[#D4A85B] bg-gradient-to-b from-[#FFFDF7] via-[#FBF1DA] to-[#F0DCB3] p-7 text-center shadow-2xl shadow-[#8A6126]/25 sm:p-10">
          <div className="mx-auto flex justify-center">
            <CuriousStudentAvatar mood="amazed" />
          </div>

          <p className="font-mythic mt-4 text-xs font-bold uppercase tracking-[0.28em] text-[#9A651A]">
            ✦ Brèche temporelle ouverte ✦
          </p>

          <div className="font-mythic mt-2 bg-gradient-to-r from-[#8E5614] via-[#C98B2B] to-[#6E3E11] bg-clip-text text-5xl font-bold tracking-[0.18em] text-transparent sm:text-6xl">
            {displayYear}
          </div>

          <p className="font-poetic mx-auto mt-4 max-w-xl text-xl leading-relaxed text-[#422B17]">
            {displayYear < 2046
              ? 'Les années défilent dans un tourbillon de lumière solaire…'
              : 'Elle s’attendait à des ruines. Elle découvre des avenues arborées où glissent des véhicules sans volant, la Place de la République illuminée de lanternes civiques, des ateliers solidaires et des bibliothèques vivantes.'}
          </p>

          {displayYear >= 2046 && (
            <div className="mt-7">
              <button
                type="button"
                onClick={handleReturnTo2026}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B3019] px-6 py-3 text-xs font-semibold tracking-wide text-[#FBF5E6] shadow-lg transition hover:bg-[#664122]"
              >
                <Sun className="h-4 w-4 text-[#F3C666]" />
                Revenir en 2026 témoigner
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ACTE 3 : RETOUR EN 2026 — ELLE RACONTE AVANT QUE SES SOUVENIRS NE S'EFFACENT */}
      {phase === 'return' && (
        <div className="relative z-10 mx-4 w-full max-w-2xl rounded-3xl border-2 border-[#CFA96E] bg-gradient-to-b from-[#FFFDF7] via-[#FBF3E2] to-[#F2E2C2] p-7 shadow-2xl shadow-[#755328]/20 sm:p-9">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <CuriousStudentAvatar mood="hopeful" />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7933E]/50 bg-[#F7E7C2] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#805016]">
                <Hourglass className="h-3.5 w-3.5 text-[#B87A1F]" />
                De retour en 2026
              </span>
              <h2 className="font-mythic mt-2 text-2xl font-bold text-[#2F1D0E]">
                « Entrez vite avant que j’oublie… »
              </h2>
              <p className="font-poetic mt-2 text-xl leading-relaxed text-[#4B331D]">
                Je viens de rentrer de 2046. Malgré les secousses, l’humanité a
                trouvé la force de s’élever avec intelligence et fraternité. Mais
                déjà mes souvenirs s’effacent : chaque porte que vous ouvrirez
                dans cette galerie rendra les images suivantes un peu plus floues.
              </p>
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleEnterGrandDoors}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#523318] via-[#6D4420] to-[#523318] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF4E4] shadow-xl shadow-[#523318]/25 transition hover:scale-[1.02]"
            >
              <DoorOpen className="h-5 w-5 text-[#F4CA6C]" />
              Ouvrir les Grandes Portes de la Galerie 3D
            </button>
          </div>
        </div>
      )}

      {/* ACTE 4 : LES GRANDES PORTES BATTANTES DU MUSÉE S'OUVRENT EN 3D */}
      {phase === 'doors' && (
        <div className="grand-doors-stage relative flex h-full w-full items-center justify-center overflow-hidden bg-[#FDF6E4]">
          {/* Torrent de lumière solaire révélé derrière les battantes */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF9E8] via-[#FCECC0] to-[#F5E4BE]">
            <Sun className="h-16 w-16 text-[#D89B34] opacity-90" />
            <p className="font-mythic mt-3 text-lg font-bold tracking-[0.25em] text-[#6B4416]">
              GALERIE DES MONDES ADVENUS
            </p>
          </div>

          {/* Battant GAUCHE */}
          <div
            className={`grand-door-left absolute inset-y-0 left-0 flex w-1/2 items-center justify-end border-r-2 border-[#B68335] bg-gradient-to-br from-[#EFE1C3] via-[#DFC79E] to-[#C9A875] pr-6 shadow-2xl sm:pr-12 ${
              doorsOpen ? 'is-open' : ''
            }`}
          >
            <div className="pointer-events-none absolute inset-6 rounded-t-[160px] rounded-b-2xl border-2 border-[#9A713C]/45 bg-[#F6EAD0]/25 sm:inset-12" />
            <div className="relative z-10 flex flex-col items-end gap-4">
              <span className="font-mythic hidden text-right text-sm tracking-[0.28em] text-[#6D4920] sm:block">
                2006
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#8A5D24] bg-gradient-to-br from-[#F4D58D] to-[#C48C33] shadow-lg">
                <span className="h-4 w-4 rounded-full bg-[#5C3A16]" />
              </span>
            </div>
          </div>

          {/* Battant DROIT */}
          <div
            className={`grand-door-right absolute inset-y-0 right-0 flex w-1/2 items-center justify-start border-l-2 border-[#B68335] bg-gradient-to-bl from-[#EFE1C3] via-[#DFC79E] to-[#C9A875] pl-6 shadow-2xl sm:pl-12 ${
              doorsOpen ? 'is-open' : ''
            }`}
          >
            <div className="pointer-events-none absolute inset-6 rounded-t-[160px] rounded-b-2xl border-2 border-[#9A713C]/45 bg-[#F6EAD0]/25 sm:inset-12" />
            <div className="relative z-10 flex flex-col items-start gap-4">
              <span className="font-mythic hidden text-left text-sm tracking-[0.28em] text-[#6D4920] sm:block">
                2046
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#8A5D24] bg-gradient-to-bl from-[#F4D58D] to-[#C48C33] shadow-lg">
                <span className="h-4 w-4 rounded-full bg-[#5C3A16]" />
              </span>
            </div>
          </div>

          {/* Faisceau d'or central avant l'ouverture */}
          {!doorsOpen && (
            <div
              aria-hidden="true"
              className="door-seam-glow pointer-events-none absolute inset-y-0 left-1/2 z-20 w-2 -translate-x-1/2"
            />
          )}
        </div>
      )}
    </div>
  );
};

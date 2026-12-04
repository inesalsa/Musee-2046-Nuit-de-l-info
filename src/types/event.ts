export type Pillar =
  | 'politique_economie'
  | 'sciences_ia'
  | 'fac_resistance'
  | 'ecologie_lowtech';

export interface MuseumEvent {
  id: string;
  year: number;
  approximate_label: string;
  pillar: Pillar;
  is_fictional: boolean;
  is_resistance: boolean;
  title_full: string;
  title_faded: string;
  summary_full: string;
  summary_faded: string;
  summary_fragment: string;
  global_takeaway: string;
}

export interface EventChronicle {
  story: string;
  historicalDetails: string;
  humanistThought: string;
  location: string;
}

export interface PillarMeta {
  id: Pillar;
  label: string;
  shortLabel: string;
  galleryWing: string;
  archetypeName: string;
  archetypeQuote: string;
  badgeClass: string;
  accentColor: string;
  doorTint: string;
  sigilColor: string;
}

export const PILLARS: Record<Pillar, PillarMeta> = {
  politique_economie: {
    id: 'politique_economie',
    label: 'Cité & Conjonctures',
    shortLabel: 'Cité & Économie',
    galleryWing: 'Aile de l’Agora',
    archetypeName: 'Bâtisseur de la Cité Fraternelle',
    archetypeQuote:
      'Vous avez suivi le souffle des peuples et la réinvention du travail : là où naît la crise, l’humanité choisit la dignité partagée.',
    badgeClass: 'bg-[#C48A3A]/15 text-[#7A4E16] border-[#C48A3A]/40',
    accentColor: 'border-[#B87D2E]',
    doorTint: 'from-[#EFE1C6] via-[#E7D4B1] to-[#D9BF93]',
    sigilColor: 'text-[#8C581A]',
  },
  sciences_ia: {
    id: 'sciences_ia',
    label: 'Sciences, IA & Mobilité',
    shortLabel: 'Sciences & IA',
    galleryWing: 'Aile d’Apollon & des Astres',
    archetypeName: 'Éclaireur de la Raison Humaine',
    archetypeQuote:
      'Vous avez contemplé les sciences mises au service de tous : la technique n’a de noblesse que lorsqu’elle libère l’esprit.',
    badgeClass: 'bg-[#467289]/15 text-[#264A5E] border-[#467289]/35',
    accentColor: 'border-[#467289]',
    doorTint: 'from-[#ECE4D4] via-[#E1D8C5] to-[#D1C4AC]',
    sigilColor: 'text-[#2D5870]',
  },
  fac_resistance: {
    id: 'fac_resistance',
    label: 'Résistants du Savoir',
    shortLabel: 'Savoir & Résistance',
    galleryWing: 'Aile d’Alexandrie',
    archetypeName: 'Gardien de la Bibliothèque Libre',
    archetypeQuote:
      'Vous avez honoré les professeurs, les étudiants et les curieux qui veillent sur la vérité comme sur une flamme vivante.',
    badgeClass: 'bg-[#8E4B3B]/15 text-[#692E20] border-[#8E4B3B]/35',
    accentColor: 'border-[#8E4B3B]',
    doorTint: 'from-[#F1E0CE] via-[#E5CCB4] to-[#D5B497]',
    sigilColor: 'text-[#733224]',
  },
  ecologie_lowtech: {
    id: 'ecologie_lowtech',
    label: 'Terre & Low-Tech',
    shortLabel: 'Terre & Low-Tech',
    galleryWing: 'Aile des Jardins Suspendus',
    archetypeName: 'Jardinier du Monde Habitable',
    archetypeQuote:
      'Vous avez écouté la sagesse des limites : une humanité sobre, ingénieuse et réconciliée avec le vivant.',
    badgeClass: 'bg-[#4F7347]/15 text-[#2F4D29] border-[#4F7347]/35',
    accentColor: 'border-[#4F7347]',
    doorTint: 'from-[#EBE7D4] via-[#DCE0C7] to-[#C8D0B1]',
    sigilColor: 'text-[#34542E]',
  },
};

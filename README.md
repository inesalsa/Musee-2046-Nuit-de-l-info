# Musée des réussites de l’Humanité (2006–2046)

Application web interactive construite pour la **20e édition de la Nuit de l’Info (2026)** avec **React, Vite, TypeScript, Tailwind CSS, Lucide React et Supabase**.

## Concept narratif
À la suite d’un prompt improbable saisi à 3h42 du matin, un étudiant est projeté 20 ans dans le futur, en **2046**. De retour en 2026, il tente de partager ce qu’il a vu — crises économiques, percées scientifiques, résistances universitaires et ingéniosité écologique — mais **ses souvenirs s’effacent à chaque carte consultée** jusqu’à ne laisser qu’une **Vision globale du futur**.

## Fonctionnalités
- **Frise chronologique interactive (2006–2046)** filtrable par pilier :
  - `politique_economie` (Politique & Économie)
  - `sciences_ia` (Sciences & IA)
  - `fac_resistance` (Résistants du Savoir)
  - `ecologie_lowtech` (Écologie & Low-Tech)
- **Érosion progressive de la mémoire** : jauge globale (100 % → 0 %) et dégradation individuelle par carte (années approximatives, titres/résumés altérés, flou et micro-glitches).
- **Mode lecture claire (accessibilité)** : désactive les effets visuels de flou et de glitch tout en conservant la narration.
- **Vision globale finale** : synthèse des enseignements essentiels (`global_takeaway`) et bouton de réinitialisation.
- **Résilience Supabase + Fallback local** : fonctionne immédiatement hors-ligne ou sans configuration Supabase grâce à `src/data/fallbackEvents.ts`.

## Démarrage rapide

```bash
npm install
npm run dev
```

## Configuration Supabase (optionnelle)
1. Copiez `.env.example` en `.env` et renseignez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
2. Exécutez le script `supabase/seed.sql` dans le SQL Editor de votre projet Supabase pour créer la table `public.events`, activer la politique RLS de lecture publique et insérer les 12 archives initiales.

import { createClient } from '@supabase/supabase-js';
import { FALLBACK_EVENTS } from '../data/fallbackEvents';
import type { MuseumEvent } from '../types/event';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface FetchEventsResult {
  events: MuseumEvent[];
  source: 'supabase' | 'fallback';
}

export async function fetchMuseumEvents(): Promise<FetchEventsResult> {
  if (!supabase) {
    return {
      events: [...FALLBACK_EVENTS].sort((a, b) => a.year - b.year),
      source: 'fallback',
    };
  }

  try {
    const { data, error } = await supabase
      .from('events')
      .select(
        'id, year, approximate_label, pillar, is_fictional, is_resistance, title_full, title_faded, summary_full, summary_faded, summary_fragment, global_takeaway'
      )
      .order('year', { ascending: true });

    if (error || !data || data.length === 0) {
      console.warn('Bascule sur les données locales :', error?.message);
      return {
        events: [...FALLBACK_EVENTS].sort((a, b) => a.year - b.year),
        source: 'fallback',
      };
    }

    return {
      events: data as MuseumEvent[],
      source: 'supabase',
    };
  } catch (err) {
    console.warn('Erreur réseau Supabase, utilisation du fallback local :', err);
    return {
      events: [...FALLBACK_EVENTS].sort((a, b) => a.year - b.year),
      source: 'fallback',
    };
  }
}

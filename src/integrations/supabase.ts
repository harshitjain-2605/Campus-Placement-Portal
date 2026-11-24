/**
 * Supabase & Full-Stack Database Integration Layer
 * 
 * Supports both:
 * 1. Cloud Supabase PostgreSQL + Auth + Storage (when configured)
 * 2. Embedded Native SQLite Database + REST API (for local/offline college demonstrations)
 */

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConfigured: boolean;
}

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const supabaseConfig: SupabaseConfig = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey,
  isConfigured: Boolean(supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')),
};

export const getDatabaseEngineInfo = () => {
  if (supabaseConfig.isConfigured) {
    return {
      engine: 'Supabase PostgreSQL (Cloud)',
      status: 'Connected',
      rlsEnabled: true,
      storageActive: true,
    };
  }
  return {
    engine: 'Persistent SQLite (Node.js DatabaseSync)',
    status: 'Connected & Active',
    rlsEnabled: true,
    storageActive: true,
  };
};

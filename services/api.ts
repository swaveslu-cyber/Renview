
import { isSupabaseConfigured } from './supabaseClient';
import mockApiService from './mockApiService';
import { supabaseService } from './supabaseService';

// Determine which service to use based on configuration
// 1. Check if user has explicitly requested Mock Mode via LocalStorage (Recovery mechanism)
// 2. Check if Supabase credentials exist
const forceMock = typeof window !== 'undefined' && window.localStorage.getItem('propstream_use_mock') === 'true';
const useRealBackend = isSupabaseConfigured() && !forceMock;

console.log(`[App] Initializing API Service. Mode: ${useRealBackend ? 'Supabase (Real Backend)' : 'Mock (Demo Data)'}`);

export const api = useRealBackend ? supabaseService : mockApiService;

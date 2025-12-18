
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// =================================================================
// 🔗 CONNECT YOUR DATABASE
// =================================================================
// 1. Go to Supabase Dashboard -> Settings -> API
// 2. Paste your Project URL and Anon Key below to switch from Mock Data to Real Data.

const SUPABASE_URL = 'https://nitkkpbzhxtqtubbtrfg.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pdGtrcGJ6aHh0cXR1YmJ0cmZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2MzAyNjksImV4cCI6MjA4MTIwNjI2OX0.mvsaoi4-UjNsWftFck_1O-NNPd6-Lx3JU3BB65C3c_g'; 

// =================================================================

export const isSupabaseConfigured = () => {
  return (
    SUPABASE_URL.length > 0 && 
    SUPABASE_ANON_KEY.length > 0 &&
    !SUPABASE_URL.includes('xyzcompany')
  );
};

// Initialize client if configured
export const supabase = isSupabaseConfigured() 
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
  : ({} as SupabaseClient);

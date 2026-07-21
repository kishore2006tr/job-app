import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-supabase-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpvYi1hcHAiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcyMTUwMDAwMCwiZXhwIjoyMDM3MDgwMDAwfQ.mockanonkey';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

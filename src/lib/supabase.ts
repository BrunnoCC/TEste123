import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Memory = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  date: string;
  order_position: number;
  created_at: string;
  updated_at: string;
};

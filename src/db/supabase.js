import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.SUPABASE_URL;
const key = import.meta.env.SUPABASE_KEY;

// Sin las claves la página avisa que no pudo cargar, en lugar de romperse
export const supabase = url && key ? createClient(url, key) : null;

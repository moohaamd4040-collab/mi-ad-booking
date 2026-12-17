/** Public project configuration supplied by the owner. Never add privileged keys here. */
export const EXTERNAL_SUPABASE_URL = "https://emluzrfudjyuvbamciyt.supabase.co";
export const EXTERNAL_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CodyHRMQVNbIZUyosDMRlA_jCndBUir";

export function externalHeaders() {
  return { apikey: EXTERNAL_SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" };
}
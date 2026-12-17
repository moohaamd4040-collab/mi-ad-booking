import { createServerFn } from "@tanstack/react-start";
import { readExternalCatalog } from "./external-catalog";
import { EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_PUBLISHABLE_KEY } from "./external-supabase";

// Owner-provided public project configuration; no privileged key or managed Cloud dependency.
export const getExternalCatalog = createServerFn({ method: "GET" }).handler(() =>
  readExternalCatalog(EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_PUBLISHABLE_KEY),
);
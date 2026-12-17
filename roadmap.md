# MAWIDI roadmap

## Current: external Supabase test connection

- [x] Connect public trainer/service reads directly to the owner-provided external project without Lovable Cloud
- [x] Receive the owner's table definitions and JSON RPC result contract
- [ ] Map availability and RPC response using the supplied definitions
- [ ] Enable persisted booking confirmation and verify atomic conflicts end-to-end (requires verified RPC contract and visible test catalog rows)

- [x] Validate the provided mawidi-test URL and publishable key without enabling Lovable Cloud
- [x] Verify the authentication health endpoint and Data API reachability without exposing connection values
- [ ] Connect mawidi-test in Lovable Settings → General → External Supabase so managed environment variables are provisioned (owner-only dashboard action)

## Completed: Phase 0, local-only

- [x] Inspect the current frontend and confirm no backend integration is connected
- [x] Add framework-independent booking, trainer, service, and slot contracts
- [x] Add server-safe validation, Saudi phone normalization, money, and Asia/Riyadh helpers
- [x] Add a replaceable repository contract and non-persistent test mock
- [x] Document the future schema and atomic persistence boundary without migrations
- [x] Test validation, timing, pricing, availability conflicts, and existing frontend rules

## Deferred by the approved scope

- Lovable Cloud provisioning remains disabled; external Supabase migrations and real booking persistence wait for the owner-managed connection
- Production atomic transaction, RLS policies, and public server endpoints
- Confirmed booking UI, real customer storage, payments, notifications, and publishing

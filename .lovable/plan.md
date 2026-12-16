# MAWIDI: first production booking milestone

## Recommended scope

Build the smallest reliable production core: **persist one real booking, prevent two customers taking the same slot, and show success only after the database commits**. Keep the existing Arabic RTL design, search, filters, and three-step dialog. Do not add payments, authentication, trainer administration, cancellations, WhatsApp, Google Calendar, or other external integrations in this milestone.

**Booking policy requiring approval:** without payment integration, the recommended behavior is a real `confirmed` booking with **no online payment collected** and clear pay-later wording. Price/deposit/remaining values remain server-calculated snapshots; the UI must not imply the deposit was paid. If confirmation without deposit is not acceptable, stop after backend testing and keep the public dialog in demo mode rather than creating unpaid, expiring reservations without an expiry system.

## Repository-grounded findings

- `src/components/miad/data.ts` contains four fictional trainers, hard-coded services, prices, availability, and a fictional previous booking.
- `src/components/miad/BookingDialog.tsx` currently sets local `done=true` after browser validation. Its dates and Arabic time labels are generated locally, and `depositBreakdown()` runs in the browser.
- `src/lib/booking.ts` owns the 25% deposit calculation and frontend filtering. Existing tests verify 200 SAR → 50 SAR deposit → 150 SAR remaining, plus filtering and sorting.
- `src/routes/index.tsx` renders directly from the local trainer array; there is no server query or mutation.
- `src/test/booking.test.ts` and `src/test/app-routing.test.tsx` are lightweight Vitest tests; there are no database or concurrency tests.
- No `src/integrations/supabase` files or backend connection exist. The project uses TanStack Start server functions on the Worker runtime; `src/start.ts` already provides server-function CSRF protection.

## Provisioning, decisions, approvals, and cost

1. **Lovable Cloud is required** for PostgreSQL, generated clients/types, and migrations. Enable it only after approval, then use an isolated draft for implementation and testing. No separate Supabase account is needed.
2. Cloud automatically provides its managed URL and publishable/secret credentials. Public catalog reads and narrowly scoped RPC calls should use the **publishable server client**, not the admin client. No payment or messaging secrets are needed. Do not hand-write generated integration files.
3. Lovable Cloud has usage-based pricing with some free monthly usage. Exact cost cannot be determined from this repository; database usage and any instance upgrade require review before launch. No payment-provider fees apply because payments remain disabled.
4. Before accepting real customer data, approve the privacy notice and retention period for customer name/phone. Replace fictional trainer profiles with owner-approved real trainers, services, prices, and slot inventory; fictional profiles must never accept real bookings.
5. **No payment provider selection yet.** Tap, Stripe, Paddle, webhooks, refund credentials, and payment states are explicitly deferred until booking correctness is proven. Publishing and production rollout remain separate approvals.

## Minimal data model

All schema changes go through the platform migration tool, with grants in the same migration and generated types refreshed afterward.

- **`trainers`**: UUID primary key, unique slug, Arabic display name, category, city, optional portrait URL, `active`, timestamps. Do not migrate demo ratings or verification as real claims.
- **`services`**: UUID, `trainer_id` FK, Arabic name, `duration_minutes > 0`, `price_halalas` integer, `active`. Integer minor units avoid floating-point money errors.
- **`booking_slots`**: UUID, `service_id` FK, `starts_at`/`ends_at` as `timestamptz`, session mode (`in_person`/`online`), and `ends_at > starts_at`. Unique `(service_id, starts_at)` prevents duplicate inventory. Availability is derived from future slots with no active booking, avoiding duplicated slot/booking status drift.
- **`bookings`**: UUID, `slot_id` and `service_id` FKs, customer name, normalized E.164 phone, status (`confirmed` initially), full/deposit/remaining halala snapshots, creation timestamp. A partial unique index on `slot_id WHERE status='confirmed'` is the final double-booking guard.

Add indexes for future slot lookup and service/catalog filtering. Grant anonymous read access only to active public trainer/service fields; expose available slots through a narrowly defined safe RPC/view. Do not grant anonymous booking-table reads or writes. The confirmation RPC returns only the new booking reference and non-sensitive appointment details. Any security-definer function must validate its own inputs, use a fixed `search_path`, and receive only the minimum execute grants.

## Atomic reservation and validation

Implement one SQL function, `create_booking`, as the booking write path. Its database transaction will:

1. Validate UUIDs, normalized contact fields, service/slot relationship, active trainer/service, slot duration/mode, and `starts_at > now()`.
2. Lock the selected slot row with `SELECT ... FOR UPDATE` and re-check that no confirmed booking exists.
3. Read price and duration from `services`; never trust browser-supplied price, deposit, trainer name, date, or time.
4. Calculate the existing 25% deposit rule in integer halalas, insert the booking, and return a plain confirmation DTO.
5. Return a typed `SLOT_UNAVAILABLE` result on lock/uniqueness conflict; never expose raw database errors.

The row lock plus partial unique index makes the operation atomic under concurrent requests. A conservative per-phone booking-frequency check can use recent booking rows without another public table; public abuse controls still need monitoring and may later justify CAPTCHA/IP throttling.

## Server and time-zone design

- Add Zod schemas for slot/service IDs, trimmed name length, and Saudi phone input. Normalize `05XXXXXXXX` to `+9665XXXXXXXX` server-side; retain client validation only for immediate feedback.
- Add public TanStack `createServerFn` functions for catalog/availability reads and booking creation. They remain public endpoints, so validation and database permissions—not route visibility—are the security boundary. Preserve existing CSRF and middleware arrays in `src/start.ts`.
- Store all timestamps in UTC. Return slot IDs and ISO timestamps; the browser selects a **slot ID**, never a reconstructed local date/time string.
- Group and format dates with `Intl.DateTimeFormat(..., { timeZone: "Asia/Riyadh" })`; Saudi Arabia remains UTC+03:00 without daylight-saving changes. Database future checks use database time. This avoids the current Arabic-label parsing and device-time-zone bugs.
- Use only Worker-compatible, bundled dependencies; the existing Zod and fetch-based Supabase clients are sufficient, so no date/time package is necessary.

## Files to change after approval

- **Platform-generated:** one booking schema migration; generated `src/integrations/supabase/*` clients and `types.ts`.
- **New:** `src/lib/booking.schemas.ts`, `src/lib/booking.functions.ts`, and catalog query options/types in `src/lib/booking-catalog.ts`.
- **Update:** `src/routes/index.tsx` to load catalog data through the route loader/query client; `BookingDialog.tsx` to use a mutation, pending state, typed conflicts, persisted confirmation, and availability invalidation.
- **Update:** `src/lib/booking.ts`, `data.ts`, `Trainers.tsx`, `Discovery.tsx`, and `SmartFilters.tsx` to consume server catalog/ISO slot data while retaining frontend filtering. Hide ratings/reviews and verification unless genuine source data exists.
- **Update or temporarily hide:** `Rebooking.tsx`, because the existing previous booking is fictional and there is no customer identity/history yet. Update `InfoDialogs.tsx` privacy/terms copy to describe real storage and the no-payment policy.
- **Tests:** extend `src/test/booking.test.ts`; add server/schema validation tests, database integration/concurrency tests, and a booking-dialog integration test. Do not place test files under `src/routes`.

## Phases and acceptance criteria

### Phase 1 — database core (exact first implementation task)

**After Cloud approval, create an isolated draft and implement the four-table migration plus `create_booking`, then prove two simultaneous requests for one slot produce exactly one booking and one `SLOT_UNAVAILABLE` response. Do not touch the UI until this passes.**

Also verify past/inactive/mismatched slots fail, anonymous users cannot read bookings, and 200 SAR produces 50 SAR deposit and 150 SAR remaining from server data.

### Phase 2 — server API

Wire validated public server functions and plain DTOs. Verify tampered prices/times are ignored or rejected, raw errors/PII are not logged, CSRF remains active, and repeated/double submissions cannot create duplicate bookings.

### Phase 3 — replace the demo flow

Load real catalog/slots, submit only slot ID plus contact details, disable the button while pending, refetch availability after success/conflict, and render confirmation only from the committed response. Preserve Arabic RTL and mobile behavior. Test midnight-boundary Riyadh display, invalid phone/name, stale-slot recovery, and reload persistence.

### Phase 4 — production readiness review

Run unit, integration, concurrency, lint, type/build, and end-to-end mobile/desktop checks. Load approved real catalog/inventory, approve privacy/retention and pay-later wording, review Cloud usage, and only then consider publishing. Payments and notifications remain disabled.

## Main risks and boundaries

- **Public spam:** unauthenticated booking needs throttling/monitoring; stronger abuse protection may require a later external CAPTCHA decision.
- **Inventory ownership:** reliable booking requires real future slot inventory; slot-generation/admin tooling is intentionally a later milestone.
- **Unpaid inventory:** indefinite `pending_payment` holds are unsafe without expiry jobs; this milestone therefore uses explicit confirmed/pay-later behavior or remains non-public.
- **PII:** real names/phones change privacy obligations; public booking-row access and sensitive logging are prohibited.
- **Demo content:** existing ratings, verification, rebooking, and trainer identities cannot be represented as genuine production facts.
- **Scope control:** cancellations, refunds, WhatsApp, and payments each change state and policy; defer them until this booking core passes all acceptance tests.

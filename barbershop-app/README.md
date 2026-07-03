# SnipQueue — Barber/Salon Booking Platform

Full-stack scaffold: **Spring Boot 3 (Java 17)** backend + **React (Vite)** frontend.

This is Phase 1: core architecture, auth, shops, services/pricing, hairstyle catalog,
and appointment booking with live wait-time estimation. The AI face try-on feature
is stubbed in the UI (`Try it on` button in the style gallery) and will be built in
the next phase as its own service.

## Architecture

**Roles:** a single `User` entity with a `Role` enum (`CUSTOMER`, `SHOP_OWNER`, `ADMIN`) —
one auth system for both sides of the marketplace.

**Core entities**
- `User` — id, name, email, password (bcrypt), role, phone
- `Shop` — id, owner (User), name, address, lat/lng, avgServiceTimeMins, openTime/closeTime
- `HairStyle` — id, name, category, previewImageUrl, overlayAssetUrl (for the future AI try-on), basePrice
- `ShopOffering` — links a Shop to a HairStyle with shop-specific price + duration
- `Appointment` — customer, shop, offering, requestedTime, estimatedWaitMins, status, priceAtBooking

**Wait-time estimation:** when a customer books, the backend sums the durations of every
`PENDING`/`CONFIRMED`/`IN_PROGRESS` appointment already ahead of them at that shop (FIFO by
`requestedTime`). Whenever a shop owner advances or completes an appointment, the whole
queue is recalculated so everyone's estimate stays accurate.

**Auth:** stateless JWT. Token carries the user's email + role; `JwtAuthFilter` reads the
`Authorization: Bearer <token>` header and populates the Spring Security context, so
`@AuthenticationPrincipal User` works in any controller.

**Security rules:** `/api/auth/**` and `/api/hairstyles/**` are public. `GET /api/shops` and
`GET /api/shops/{id}/offerings` are public (customers browse without logging in). Everything
else under `/api/shops/**` and shop-owner queue endpoints require the `SHOP_OWNER` role.
Booking and viewing your own appointments require any authenticated user.

## Project layout

```
backend/   Spring Boot (Maven)
  src/main/java/com/barbershop/
    entity/        JPA entities
    repository/     Spring Data repositories
    dto/           request/response objects
    service/       business logic (auth, shop management, appointments)
    controller/    REST endpoints
    security/      JWT util + filter
    config/        Spring Security config, CORS, demo data seeder

frontend/  React 18 + Vite + react-router
  src/
    api/           axios wrappers per resource
    context/       AuthContext (JWT + user stored in localStorage)
    pages/         Home, Login, Register, ShopList, ShopDetail,
                   HairStyleGallery, MyAppointments, OwnerDashboard
    components/    Navbar, ProtectedRoute
```

## Running locally

### Backend (port 8080)
Requires Java 17+ and Maven.
```bash
cd backend
mvn spring-boot:run
```
Runs on the `dev` profile by default: in-memory H2 database, auto-seeded with 5 demo
hairstyles on first boot. H2 console at `http://localhost:8080/h2-console` (JDBC URL
`jdbc:h2:mem:barbershop`, user `sa`, empty password).

For production, run with `--spring.profiles.active=prod` and set `DB_URL`, `DB_USER`,
`DB_PASSWORD`, and `JWT_SECRET` environment variables (Postgres).

### Frontend (port 5173)
Requires Node 18+.
```bash
cd frontend
npm install
npm run dev
```
Vite proxies `/api/*` to `http://localhost:8080`, so no CORS config is needed in dev.

## Try it end to end

1. Start both servers.
2. Register as a **shop owner**, create a shop, add a couple of services
   (pick from the seeded hairstyles, set your own price/duration).
3. Register a second account as a **customer**, go to "Find a shop," open the shop,
   and book a service — you'll see the live estimated wait and price.
4. Back in the shop owner dashboard, advance the appointment through
   Confirm → Start → Done and watch the queue re-sort.

## What's next (Phase 2)

- AI face try-on: a dedicated endpoint/service that takes a webcam frame + a
  `HairStyle.overlayAssetUrl` and returns a real-time composited preview
  (candidates: MediaPipe Face Mesh in the browser for landmark tracking, with the
  overlay warped and rendered client-side for real-time performance instead of
  round-tripping every frame to the server).
- Real image assets for the style gallery (currently placeholders).
- Shop owner analytics (busiest hours, no-show rate).
- Notifications (SMS/push) when a customer is close to the front of the queue.

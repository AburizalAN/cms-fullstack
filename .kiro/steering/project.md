# Project Steering

## Overview

This is a fullstack blog/portfolio monorepo with a Next.js client and an Express.js server. The root `package.json` uses `npm-run-all` to run both in parallel via `yarn watch`.

## Tech Stack

### Client (`/client`)
- Next.js 14 (App Router) with TypeScript
- Tailwind CSS + SCSS for styling (`tailwind.config.js` has `important: true`)
- SWR for data fetching/caching
- Axios for HTTP requests (via `useAxios` hook)
- React Hook Form for forms
- Headless UI for accessible UI primitives (Disclosure, Combobox, etc.)
- TipTap / BlockNote for rich text editing
- Three.js / React Three Fiber / GSAP for 3D and animations
- `react-icons` for icons
- `js-cookie` for JWT token storage
- `sanitize-html` for content sanitization
- `react-loading-skeleton` for loading states
- Dev port: 3001

### Server (`/server`)
- Express.js (plain JavaScript, CommonJS modules)
- MySQL via `mysql2` (connection pool with named placeholders)
- JWT authentication (`jsonwebtoken`)
- `bcrypt` / `bcryptjs` for password hashing
- ImageKit for image storage/CDN
- `express-validator` for request validation
- `multer` for file uploads
- `sanitize-html` for content sanitization
- `morgan` for request logging
- `nodemon` for dev reloading
- Dev port: 4000

## Project Structure

```
/
├── client/                  # Next.js frontend
│   ├── app/                 # App Router pages
│   │   ├── blog/[slug]/     # Blog detail page
│   │   ├── dashboard/       # Auth-protected dashboard
│   │   │   ├── create-post/
│   │   │   └── edit-post/
│   │   └── page.tsx         # Home/portfolio page
│   ├── components/
│   │   ├── content/Home/    # Homepage sections (Header, Skills, Projects, etc.)
│   │   ├── features/        # Feature-specific components (auth, blog, dashboard)
│   │   ├── reusable/        # Shared UI components (Button, Modal, Spinner, etc.)
│   │   ├── Navbar/          # Navigation components
│   │   ├── sidebar/         # Sidebar components
│   │   ├── BlockNote/       # BlockNote editor wrapper
│   │   └── RichTextEditor/  # TipTap editor wrapper
│   ├── hooks/               # Custom hooks (useAxios, useSWR, useFetch, useWindowWidth)
│   ├── services/            # API service hooks (postServices, authService, imageServices)
│   ├── hocs/                # Higher-order components (withAuth)
│   ├── styles/              # Global SCSS and module styles
│   └── utils/               # Helpers and utilities
├── server/                  # Express backend
│   ├── config/              # DB pool and ImageKit config
│   ├── middleware/           # Auth (requireLogin) and validation middleware
│   ├── models/              # Database query functions (raw SQL)
│   ├── routes/              # Router + controller pairs per domain
│   │   ├── auth/
│   │   ├── posts/
│   │   ├── planets/
│   │   └── users/
│   └── utils/               # Transaction helper
```

## Conventions & Patterns

### Client

- All page components use `"use client"` directive (client-side rendering).
- Path alias `@/*` maps to the client root (configured in `tsconfig.json`).
- API base URL is set via `process.env.apiBaseUrl` (exposed through `next.config.js` from `.env`).
- Auth tokens are stored in cookies (`jwtToken`) and attached to requests via `useAxios`.
- Data fetching uses custom `useSWR` wrapper with error toast handling and `revalidateOnFocus: false`.
- Service files export custom hooks that combine `useSWR` (reads) and `useFetch` (mutations).
- The `withAuth` HOC wraps dashboard pages to gate access, showing a Login component if unauthenticated.
- Reusable components are barrel-exported from `components/reusable/index.ts`.
- State management is local (`React.useState`), no global store.
- Feature components live under `components/features/{domain}/`.
- Toast messages use the custom `message()` utility from reusable components.
- Loading states use `react-loading-skeleton`.

### Server

- CommonJS (`require`/`module.exports`) throughout.
- Each route domain has a `{domain}.router.js` and `{domain}.controller.js` pair.
- Models export plain functions that run raw SQL queries using `mysql2` named placeholders.
- Controllers follow the pattern: `async (req, res, next) => { try { ... } catch (err) { next(err) } }`.
- Global error handler in `app.js` returns `{ status, message, data }` JSON.
- Auth middleware (`requireLogin`) verifies JWT from `Authorization: Bearer <token>` header.
- Validation uses `express-validator` body checks + `handleValidation` middleware.
- Database transactions use a `transaction()` utility that wraps a callback in START/COMMIT/ROLLBACK.
- API responses follow the shape: `{ message: "Success", data: ... }`.

## Build & Run

- `yarn watch` — runs both client and server concurrently
- `yarn watch-client` — runs Next.js dev server on port 3001
- `yarn watch-server` — runs Express server with nodemon on port 4000
- `yarn build-client` — builds the Next.js production bundle
- `yarn --cwd client lint` — runs ESLint on the client

## Environment Variables

### Client (`client/.env`)
- `API_BASE_URL` — backend API URL (default: `http://localhost:4000`)

### Server (`server/.env`)
- `PORT` — server port
- `DB_HOST`, `DB_USERNAME`, `DB_PASS`, `DB_NAME` — MySQL connection
- `JWT_SECRET_KEY` — JWT signing secret
- `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT` — ImageKit credentials

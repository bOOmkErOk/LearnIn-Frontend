# LearnIn — Creator-Subscription EdTech SaaS (Frontend)

The modern **Angular** single-page application for **LearnIn**, a creator-subscription learning platform. Built with **Standalone Components**, **Angular Signals**, **NGXS State Management**, **Apollo GraphQL**, and **Stripe Checkout**.

---

## Tech Stack

- **Framework:** Angular (Standalone Components, Signals, Reactive Forms)
- **State Management:** **NGXS** (`AuthState`, `CourseState`, `SubscriptionState`) with `localStorage` session persistence
- **Data Fetching:**
  - **Apollo Client (`apollo-angular`)** for GraphQL queries (catalog browsing, creator profiles, protected lesson lists, active subscriptions)
  - **Angular `HttpClient`** + functional JWT `HttpInterceptor` for REST mutations and file uploads
- **Styling:** Custom responsive dark-mode UI built with SCSS and CSS custom properties

---

## Key Features

- **Authentication & SMTP Verification Flow:** Registration, 6-digit email verification with code resend support, and JWT route guards (`authGuard`, `teacherGuard`).
- **Teacher Studio (`/teacher-dashboard`):**
  - Create, edit, and delete courses and lessons.
  - Drag-and-drop `.mp4` / `.webm` video uploader that automatically reads video duration metadata in the browser before uploading.
- **Creator Profiles & Stripe Checkout (`/teachers/:id`):**
  - View creator catalogs, subscribe via hosted **Stripe Checkout**, and unlock all courses immediately upon payment redirect.
- **Course Player (`/courses/:id/watch`):**
  - Subscription-gated HTML5 video player with interactive curriculum navigation and auto-advancing lesson selection.

---

## Local Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org) (v20+)
- Running instance of the [LearnIn Backend API](https://github.com) on `http://localhost:5205`

### 2. Install & Run
```bash
npm install
npm start
```
Open `http://localhost:4200` in your browser.

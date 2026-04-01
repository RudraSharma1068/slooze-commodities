# Slooze — Commodities Management System

Hey! This is my submission for the Slooze frontend take-home challenge.
I built a commodities management system with role-based access, a clean
dashboard, product management, and dark mode — all in Next.js 14.

## 🔗 Live Demo

👉 [https://slooze-commodities-neon.vercel.app/login](https://slooze-commodities-neon.vercel.app/login)

## 🧪 Demo Credentials

| Role         | Email                  | Password     |
|--------------|------------------------|--------------|
| Manager      | manager@slooze.com     | manager123   |
| Store Keeper | keeper@slooze.com      | keeper123    |

Try logging in as both — the experience is quite different. Manager gets
the full dashboard with stats and alerts, Store Keeper only sees products.

## ✨ What I Built

- **Login** with validation and demo credentials shown on the page
- **Dashboard** (Manager only) — stats cards, low stock alerts, recent activity
- **Products page** — searchable table with add, edit and delete
- **Add Product** — form with validation and success redirect
- **Dark mode** — remembers your preference across refreshes
- **Fully responsive** — works on mobile with a collapsible sidebar

## 🛠️ Tech Stack

Next.js 14 · TypeScript · Tailwind CSS · Heroicons · React Context · Apollo Client

## 🚀 Run Locally
```bash
git clone https://github.com/RudraSharma1068/slooze-commodities.git
cd slooze-commodities
npm install
npm run dev
```

## 🔒 Role-Based Access

| Feature        | Manager | Store Keeper |
|----------------|---------|--------------|
| Dashboard      | ✅      | ❌           |
| View Products  | ✅      | ✅           |
| Add / Edit     | ✅      | ✅           |
| Delete         | ✅      | ❌           |

## 📌 Notes

- Mock users are used instead of signup since this is an internal tool
  where accounts are provisioned by admins — not self-registered.
- Apollo Client is fully configured with all queries ready. Connecting
  to the real backend just means swapping mock data with Apollo hooks.

---

Built with ☕ by Rudra Sharma

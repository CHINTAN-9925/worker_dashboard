# SevakID — Dignity Made Digital

A four-portal domestic worker welfare platform for India. Built with Next.js 14 + TypeScript + Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## 🔑 Demo Credentials

| Portal | URL | Credentials |
|--------|-----|-------------|
| Worker PWA | `/worker/login` | Any 10-digit phone + OTP: **1234** |
| Employer | `/employer/login` | Any 10-digit phone + OTP: **1234** |
| Admin | `/admin/login` | admin@sevakid.in / admin123 |
| Government | `/government/login` | govt@sevakid.in / govt123 |

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Landing page (portal selection)
│   ├── worker/
│   │   ├── login/                # Phone OTP login
│   │   ├── register/             # 3-step registration (with voice)
│   │   ├── dashboard/            # Worker home
│   │   ├── id-card/              # Digital ID card
│   │   ├── jobs/                 # Current & past jobs
│   │   ├── wages/                # Payment history
│   │   ├── reviews/              # Employer reviews
│   │   ├── sos/                  # Full-screen SOS button
│   │   └── settings/             # Language, emergency contact
│   ├── employer/
│   │   ├── login/                # Phone OTP login
│   │   ├── register/             # Employer signup
│   │   ├── dashboard/            # Stats + recommendations
│   │   ├── search/               # AI worker matching
│   │   ├── worker/[id]/          # Worker profile + hire modal
│   │   ├── workers/              # All engagements
│   │   └── payments/             # Record wages + slips
│   ├── admin/
│   │   ├── login/                # Email + password
│   │   ├── dashboard/            # Platform stats
│   │   ├── verifications/        # Review + approve/reject
│   │   ├── workers/              # Searchable worker table
│   │   └── sos/                  # Live SOS monitor
│   └── government/
│       ├── login/                # Official credentials
│       └── dashboard/            # Full analytics: trends, map, welfare, wages
├── components/
│   ├── ui/                       # Shared: Button, Input, Badge, Modal, etc.
│   ├── worker/WorkerLayout.tsx   # Mobile-first bottom nav
│   ├── employer/EmployerLayout.tsx # Sidebar + responsive
│   ├── admin/AdminLayout.tsx     # Dark sidebar
│   └── government/GovtLayout.tsx # Top nav
├── lib/
│   ├── api.ts                    # All API calls (backend-ready with comments)
│   ├── auth-context.tsx          # Auth state (Firebase-ready with comments)
│   └── utils.ts                  # Formatters, helpers
├── data/
│   └── dummy.ts                  # Realistic Surat dummy data
└── types/
    └── index.ts                  # Full TypeScript types
```

---

## 🔌 Backend Integration

All backend calls are in `src/lib/api.ts`. Every function has:
1. **Commented-out real API call** — uncomment when Flask is ready
2. **Dummy data return** — works right now without backend

### To connect to Flask backend:
1. Set `NEXT_PUBLIC_API_URL=http://localhost:5000` in `.env.local`
2. Uncomment the `apiRequest()` calls in `src/lib/api.ts`
3. Comment out or remove the dummy data returns

---

## 🔐 Auth Integration

Auth is in `src/lib/auth-context.tsx`. Currently uses hardcoded demo auth.

### To connect Firebase:
```bash
npm install firebase
```
Then follow the comments in `src/lib/auth-context.tsx` to swap in Firebase Phone Auth + Email Auth.

---

## ☁️ Third-Party Services

### Cloudinary (Photo/Document Upload)
- In `src/lib/api.ts`, find `uploadPhoto` and `uploadAadhaar`
- Uncomment the Cloudinary fetch calls
- Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

### OpenAI Whisper (Voice Input)
- In `src/lib/api.ts`, find `voiceAPI.transcribe`
- Backend Flask route handles Whisper API calls
- Currently returns hardcoded demo data

### Google Maps (Welfare Heatmap)
- In `src/app/government/dashboard/page.tsx`
- Set `NEXT_PUBLIC_GOOGLE_MAPS_KEY`
- The map section has a placeholder showing where to add the component

### MSG91 (SOS SMS)
- Handled entirely on Flask backend
- Frontend calls `POST /api/sos/trigger`
- Backend sends SMS via MSG91

---

## 🎨 Design System

- **Font Display**: Playfair Display (headings)
- **Font Body**: DM Sans (text)
- **Primary**: Saffron (#ff6f0e) — Worker portal accent
- **Secondary**: Teal (#2da394) — Employer + verified status
- **Neutral**: Warm grays — backgrounds, borders
- **Alert**: Red — SOS, at-risk indicators
- **Government**: Blue — analytics portal

---

## 📱 Portal Design Principles

- **Worker PWA**: Mobile-first, large touch targets, voice-first, max-w-md centered
- **Employer**: Desktop-first with sidebar, responsive to mobile
- **Admin**: Dark sidebar (warm-900), data-dense tables
- **Government**: Wide layout, chart-heavy, analytics-focused

---

## 🗓️ Demo Flow (2.5 minutes)

1. Open `/worker/login` → enter any phone → OTP: 1234 → Dashboard shows Kamla Devi
2. Show ID card with QR code
3. Switch to `/admin/login` → admin@sevakid.in/admin123 → Verifications → Approve Meena Sharma
4. Switch to `/employer/login` → Search: skill=cooking, locality=Adajan → 94% match Kamla
5. Click Hire → fill form → confirm
6. Back to worker → SOS page → press button → confirm → "SMS sent"
7. Open `/government/login` → govt@sevakid.in/govt123 → Welfare Map tab → show red zones

---

Built for India. Built for dignity. 🇮🇳

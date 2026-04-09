# AI Hieu Ban — Frontend

Next.js 16 + React 19 + Tailwind CSS v4 frontend cho AI Hieu Ban platform.

## Yeu cau

- Node.js >= 18
- npm
- Backend API dang chay (local hoac deployed)

## Cai dat

```bash
npm install
cp .env.example .env.local   # sua gia tri neu can
```

## Moi truong (Environments)

| Moi truong | Lenh | API Backend | Muc dich |
|------------|------|-------------|----------|
| **Local** | `npm run dev` | `localhost:3001` (via rewrite) | FE + BE chay tren may |
| **Dev** | `npm run dev:remote` | Railway deployed BE | FE local, BE deployed |
| **Prod** | Vercel auto | Railway deployed BE | Production |

### Local (mac dinh)

FE ket noi toi BE local qua Next.js rewrites. Can chay BE truoc.

```bash
# Terminal 1 — Backend (trong thu muc backend)
cd ../ai-hieu-ban-backend
npm run dev:local

# Terminal 2 — Frontend
npm run dev
```

Mo `http://localhost:3000`

### Dev (FE local + BE deployed)

FE chay tren may, goi API toi BE tren Railway.

```bash
npm run dev:remote
```

### Prod (Vercel)

Vercel tu dong dung `NEXT_PUBLIC_API_URL` tu Vercel env vars.
Set trong Vercel dashboard: `NEXT_PUBLIC_API_URL=https://ai-hieu-ban-backend-production-4bb3.up.railway.app`

## Scripts

| Lenh | Muc dich |
|------|----------|
| `npm run dev` | Chay local (FE → localhost:3001) |
| `npm run dev:remote` | Chay local (FE → deployed BE) |
| `npm run build` | Build production |
| `npm run start` | Start production server |
| `npm run lint` | Kiem tra ESLint |

## Cau truc

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (font, sidebar, nav)
│   ├── page.tsx            # Trang chu — gallery nhan vat
│   ├── dang-nhap/          # Dang nhap (Google OAuth)
│   ├── goi-dich-vu/        # Bang gia (Free/Premium)
│   ├── ho-so/              # Trang ca nhan
│   ├── tao-nhan-vat/       # Tao nhan vat moi
│   └── tro-chuyen/[id]/    # Chat voi nhan vat
├── components/
│   ├── auth-initializer.tsx
│   ├── bottom-nav.tsx      # Mobile navigation
│   ├── sidebar-nav.tsx     # Desktop sidebar
│   ├── character-card.tsx  # Card nhan vat
│   ├── chat-bubble.tsx     # Bong chat tin nhan
│   ├── chat-input.tsx      # Input gui tin nhan
│   ├── pricing-card.tsx    # Card goi dich vu
│   ├── query-provider.tsx  # TanStack Query
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── api-client.ts       # Fetch API wrapper
│   ├── utils.ts            # cn() utility
│   └── hooks/
│       └── use-api.ts      # TanStack Query hooks
└── stores/
    └── auth-store.ts       # Zustand auth state
```

## Cac trang (Routes)

| Route | Mo ta |
|-------|-------|
| `/` | Trang chu — gallery nhan vat, loc theo gioi tinh |
| `/dang-nhap` | Dang nhap bang Google |
| `/goi-dich-vu` | Bang gia Free / Premium |
| `/ho-so` | Thong tin ca nhan, lich su thanh toan |
| `/tao-nhan-vat` | Tao nhan vat (3 buoc) |
| `/tro-chuyen/:id` | Chat voi nhan vat |

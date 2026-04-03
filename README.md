# Chandan Finance Tracker

Modern **Next.js 16** personal finance app with **TypeScript**, **Zustand**, **Tailwind CSS**, and **Recharts**. Fully static, production‑ready.



## ✨ Features

- **Dashboard** - Wallet balance, earnings/spending charts, category pie charts
- **Transactions** - CRUD with search, filters (date/category/type), pagination
- **Insights** - Monthly stats, top expenses, savings rate, financial health
- **Goals** - Track savings progress with quick‑add buttons
- **Reports** - Monthly/yearly income vs expense bar charts
- **Admin/Viewer Roles** - Admin can add/edit/delete
- **Responsive** - Mobile‑first, works on all screens
- **Indian Rupees (₹)** - Formatted currency
- **Mock Data** - 25+ realistic transactions included

## 🚀 Quick Start

```bash
# Clone & install
git clone <your-repo> financial-app-chandan
cd financial-app-chandan
npm install

# Development
npm run dev

# Build & Start Production
npm run build
npm start
```

**Live Demo**: [Deployed on Vercel](https://financial-app-chandan.vercel.app)

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard with charts & summary cards |
| `/transactions` | Full transaction table + filters |
| `/insights` | Monthly analytics & spending insights |
| `/goals` | Savings goals with progress bars |
| `/reports` | Income/expense charts by month/year |

## 🛠 Tech Stack

```
Frontend: Next.js 16.2.2 (App Router, Turbopack)
Styling: Tailwind CSS v4
State: Zustand (with persistence)
Charts: Recharts
Icons: Lucide React
Date: date-fns
Types: Full TypeScript
Form: Native HTML forms
```

## 🎨 Customization

**Tailwind Colors** (`tailwind.config.ts`):
```js
colors: {
  slate: colors.slate,
  blue: colors.blue,
  emerald: colors.emerald,
  rose: colors.rose
}
```

## 🌟 Key Components

- **Reusable**: `Button`, `Modal`, `DateRangePicker`, `ToastProvider`
- **Layouts**: Collapsible Sidebar, Sticky Header
- **Stores**: `transaction-store.ts`, `ui-store.ts`
- **Utils**: `formatINR()`, mock data generator

## 🚀 Deployment

### Vercel (1 click)
```
npm i -g vercel
vercel --prod
```

### Netlify
```
npm run build
# Drag `.next` folder to netlify.com/drop
```

### Static Hosting
```
npm run build
# Serve `.next` folder (all static ✅)
```

## 📁 Project Structure

```
financial-app-chandan/
├── app/                 # App Router pages
├── components/
│   ├── dashboard/       # Charts, Cards
│   ├── layout/          # Header, Sidebar
│   ├── transactions/    # Table, Filters, Modals
│   └── ui/              # Button, Modal, Toast
├── lib/                 # Mock data, utils
├── stores/              # Zustand stores
├── types/               # TypeScript interfaces
├── globals.css          # Tailwind styles
└── tailwind.config.ts   # Custom theme
```

## 🔧 Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

## 📦 Dependencies

```bash
npm i next@16.2.2 react react-dom zustand recharts lucide-react date-fns
npm i -D typescript tailwindcss postcss autoprefixer @types/node @types/react
```

## 🙌 Contributing

1. Fork & clone
2. `npm install`
3. `npm run dev`
4. Add feature / fix bug
5. `npm run build` (TypeScript must pass)
6. PR with description

## 👨‍💻 Author

**Sai Chandan Yadav**  
Hyderabad, Telangana, India  
[LinkedIn](https://linkedin.com/in/saichandanyadav) | [Portfolio](https://saichandanyadav.vercel.app)

## 📄 License

MIT License - feel free to use in commercial projects! 🚀

***

⭐ **Star this repo** if it helps you build something awesome!
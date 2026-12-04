# WebVitals UI

A web performance analyzer that explains your website's performance in plain English. Built with React and TypeScript, it gives actionable insights into Core Web Vitals and other performance metrics.

**Live:** https://webvitals-doctor.netlify.app

## How it works

The UI sends the URL to the [webvitals-be](https://github.com/ramakrishnakatragadda/webvitals-be) API. The API runs Google Lighthouse through the **PageSpeed Insights API**, so Google's servers do the audit; no browser runs on our side. The API then turns the result into the summary shown here.

```
this UI (Netlify) ──► webvitals-be API (Render) ──► PageSpeed Insights API (Google)
```

## ✨ Features

- **Performance Analysis**: Analyze any public website with Google Lighthouse (via the PageSpeed Insights API)
- **Core Web Vitals**: LCP (Largest Contentful Paint), CLS (Cumulative Layout Shift), TBT (Total Blocking Time) and FCP (First Contentful Paint)
- **Smart Insights**: Get clear explanations of performance issues in plain English
- **Performance Score**: Visual representation of overall performance score
- **Optimization Opportunities**: Identify specific areas for improvement with estimated savings
- **Load Timeline**: Visualize how your page loads over time
- **Performance History**: Track score changes across runs (stored in Supabase by the API)
- **Responsive Dashboard**: Clean, intuitive interface built with Tailwind CSS

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Recharts** - Performance charts
- **Axios** - API requests
- **Lucide React** - Icons

## Usage

1. Enter a website URL (e.g., `https://example.com`) on the landing page
2. Click "Analyze Performance" to run the analysis
3. Wait for the analysis to complete (runs Google Lighthouse via the PageSpeed Insights API, usually 15-30s)
4. View the comprehensive performance report including:
   - Overall performance score
   - Core Web Vitals metrics
   - Performance insights and issues
   - Load timeline visualization
   - Optimization opportunities
   - Performance history over time

## Project Structure

```
src/
├── api/             # Calls the backend API, keeps reports for refresh
│   └── analyze.ts
├── components/       # Reusable UI components
│   ├── Alert.tsx
│   ├── FeatureCard.tsx
│   ├── InsightCard.tsx
│   ├── MetricCard.tsx
│   ├── Navigation.tsx
│   ├── ScoreCircle.tsx
│   └── StatusBadge.tsx
├── pages/           # Page components
│   ├── Dashboard.tsx
│   ├── Landing.tsx
│   └── Loading.tsx
├── config/          # API base URL
│   └── api.ts
├── styles/          # Global styles
│   └── tailwind.css
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```


## Local development

Requires Node 20.19+ (see `.nvmrc`).

```bash
npm install
npm run dev   # http://localhost:5173, proxies /api to the backend on localhost:5000
```

Run the backend locally too (see the webvitals-be README); it needs a PageSpeed Insights API key.

## Deployment (Netlify)

Netlify builds from `main` using `netlify.toml` (Node 22, `npm run build`, publishes `dist`). Set `VITE_API_BASE_URL` to the backend URL in Netlify's environment variables (currently `https://webvitals-doctor.onrender.com`).

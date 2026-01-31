# WebVitals UI

A modern web performance analyzer that helps you understand your website's performance in plain English. Built with React, TypeScript, and powered by Lighthouse, this tool provides actionable insights into Core Web Vitals and other performance metrics.

## ✨ Features

- **Performance Analysis**: Analyze any website using Google Lighthouse
- **Core Web Vitals**: Measure critical metrics like LCP (Largest Contentful Paint), CLS (Cumulative Layout Shift), and responsiveness
- **Smart Insights**: Get clear explanations of performance issues in plain English
- **Performance Score**: Visual representation of overall performance score
- **Optimization Opportunities**: Identify specific areas for improvement with estimated savings
- **Load Timeline**: Visualize how your page loads over time
- **Performance History**: Track performance changes across multiple runs
- **Responsive Dashboard**: Clean, intuitive interface built with Tailwind CSS

## 🛠️ Tech Stack

- **React 18** - UI library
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
3. Wait for the Lighthouse analysis to complete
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
├── components/       # Reusable UI components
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
├── styles/          # Global styles
│   └── tailwind.css
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```


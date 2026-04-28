# AI-Powered Business Analytics Copilot

**Transform plain English into actionable business insights — instantly.**

Ask a question → SQL is generated → Database is queried → Charts appear → Insights are delivered.

---

## Live Demo

[https://ai-analytics-copilot.vercel.app](https://ai-analytics-copilot.vercel.app)

---

## What This Project Does

Most analytics tools require SQL knowledge or a data team. This project removes that barrier. A business user types a question in plain English, and the system automatically generates a SQL query, runs it against a real PostgreSQL database, and renders the result as an interactive chart — all within seconds.

---

## Key Features

**Natural Language to SQL**
Business questions are parsed and converted into optimized PostgreSQL queries without any manual coding.

**Real-Time Database Execution**
Queries run live against a Supabase PostgreSQL instance, returning actual data — not hardcoded samples.

**Automatic Chart Selection**
The system detects the shape of the result and picks the right chart type automatically:
- Bar chart for comparisons
- Pie chart for category distribution
- Line chart for time-series trends

**KPI Dashboard**
Three live metrics load on startup — total revenue, total orders, and total customers.

**AI Insight Generation**
Each query result is accompanied by a plain-English business insight.

**Fallback Mode**
When the LLM API quota is unavailable, a rule-based SQL engine handles common queries gracefully, ensuring the app never breaks.

**Full-Stack Single Deployment**
Frontend and backend are combined in one Next.js project and deployed together on Vercel.

---

## System Architecture

```
User Question (Natural Language)
          ↓
   Next.js Frontend
          ↓
  /api/query (API Route)
          ↓
   Gemini LLM → SQL   (or fallback rule engine)
          ↓
  Supabase PostgreSQL
          ↓
   JSON Result Returned
          ↓
  Chart + KPI + Insight Rendered
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| AI / LLM | Google Gemini API (with fallback) |
| Charts | Recharts |
| Deployment | Vercel |
| Language | TypeScript |

---

## Database Schema

The project uses a simulated e-commerce database with four tables:

**customers** — id, name, email, city, country, created_at

**products** — id, name, category, price, stock, created_at

**orders** — id, customer_id, order_date, status, total_amount

**order_items** — id, order_id, product_id, quantity, unit_price

---

## Supported Queries (Examples)

- Show total revenue
- Show revenue by order date
- Show total sales by category
- Show orders per customer
- Which product category made the most sales?
- Show top customers by revenue
- dashboard kpi

---

## Local Setup

**1. Clone the repository**

```bash
git clone https://github.com/Thriguna333/ai-analytics-copilot.git
cd ai-analytics-copilot
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

**4. Run the development server**

```bash
npm run dev
```

Open `http://localhost:3000`

---

## Project Structure

```
ai-analytics-copilot/
├── app/
│   ├── page.tsx              # Main dashboard UI
│   └── api/
│       ├── query/
│       │   └── route.ts      # SQL generation + execution
│       └── schema/
│           └── route.ts      # Database schema API
├── lib/
│   └── supabase.ts           # Supabase client
├── .env.local                # Environment variables (not committed)
└── README.md
```

---

## How the SQL Generation Works

When Gemini API is available:

1. The schema (table names + column names) is passed to the LLM as context
2. The user's question is sent as a prompt
3. The LLM returns a SQL SELECT query
4. The query is validated for safety (no INSERT, UPDATE, DELETE, DROP allowed)
5. The sanitized query runs on Supabase via a dynamic PostgreSQL function

When the LLM quota is exceeded, the fallback engine handles common patterns using keyword matching.

---

## Security Measures

- Only SELECT queries are allowed — all mutation queries are blocked at the API level
- Environment variables are stored in Vercel and never committed to GitHub
- Supabase RLS (Row Level Security) can be enabled for production use

---

## Sample API Response

```json
{
  "sql": "SELECT SUM(total_amount) AS total_revenue FROM orders",
  "data": [
    { "total_revenue": 16892 }
  ],
  "insight": "Based on your query, the system retrieved 1 result highlighting key business patterns."
}
```

---

## Deployment

This project is deployed on Vercel. The Next.js API routes are treated as serverless functions, so both frontend and backend go live in a single deployment.

Environment variables are configured in Vercel's project settings under Environment Variables.

---

## Possible Extensions

- Full dynamic LLM querying with any natural language input
- Authentication system with per-user dashboards
- Export results as CSV or Excel
- Chat-style conversational interface
- Integration with a real business database

---

## Author

**Thriguna**
GitHub: [github.com/Thriguna333](https://github.com/Thriguna333)

---

*Built with Next.js, Supabase, Recharts, and Google Gemini. Deployed on Vercel.*

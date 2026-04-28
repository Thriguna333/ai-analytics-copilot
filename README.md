AI-Powered Business Analytics Copilot

Ask business questions in natural language. The system generates SQL, runs it on Supabase PostgreSQL, creates charts, and summarizes insights.

Live Demo: ai-analytics-copilot.vercel.app

Overview
Analytics Copilot is an AI-powered business intelligence tool that bridges the gap between natural language and data. Simply type a business question — the system converts it to SQL, executes it against a live Supabase PostgreSQL database, auto-generates a chart, and delivers a narrative business insight.

Features
FeatureDescriptionNatural Language to SQLAsk questions in plain English; AI generates accurate SQLSupabase PostgreSQLQueries run live on a real e-commerce databaseAuto Chart GenerationCharts are auto-selected based on result shape (Recharts)Narrative Business InsightsHuman-readable summaries of every query result

Tech Stack
LayerTechnologyDatabaseSupabase (PostgreSQL)BackendNext.js API RoutesChartsRechartsAIClaude / GPT (Text-to-SQL + Insights)DeploymentVercelFrontendNext.js, Tailwind CSS

Installation & Setup
Prerequisites

Node.js 18+
A Supabase account
An Anthropic or OpenAI API key

1. Clone the repository
bashgit clone https://github.com/your-username/ai-analytics-copilot.git
cd ai-analytics-copilot
2. Install dependencies
bashnpm install
3. Configure environment variables
Create a .env.local file in the root directory:
envNEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
ANTHROPIC_API_KEY=your_anthropic_api_key
4. Set up the database schema
Run the following SQL in your Supabase SQL editor:
sqlCREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_date DATE NOT NULL,
  customer_id INTEGER,
  total_amount NUMERIC(10,2),
  category TEXT,
  product TEXT
);
5. Run locally
bashnpm run dev
Open http://localhost:3000 in your browser.

Usage

Navigate to the Dashboard page.
Type a business question in the "Ask your data" text area.
Click Generate Analytics.
View the auto-generated chart, the SQL used, and the AI insight.

Suggested Questions

Show total revenue
Show revenue by order date
Show total sales by category
Show orders per customer
Which product category made the most sales?
Show top customers by revenue


Project Structure
ai-analytics-copilot/
├── app/
│   ├── page.tsx              # Home / landing page
│   ├── dashboard/
│   │   └── page.tsx          # Main analytics dashboard
│   └── api/
│       └── analytics/
│           └── route.ts      # API route: NL → SQL → results → insight
├── components/
│   ├── Chart.tsx             # Recharts wrapper with auto chart selection
│   ├── QueryInput.tsx        # Natural language input component
│   └── InsightCard.tsx       # AI insight display
├── lib/
│   ├── supabase.ts           # Supabase client
│   └── prompt.ts             # SQL generation prompt
└── .env.local                # Environment variables (not committed)

API Reference
POST /api/analytics
Converts a natural language query to SQL, executes it, and returns results with chart config and insight.
Request:
json{ "question": "Show revenue by order date" }
Response:
json{
  "sql": "SELECT order_date, SUM(total_amount) AS revenue FROM orders GROUP BY order_date ORDER BY order_date",
  "data": [
    { "order_date": "2026-01-10", "revenue": 3298 },
    { "order_date": "2026-03-01", "revenue": 6498 }
  ],
  "chartType": "line",
  "insight": "Revenue by order date has been visualized automatically."
}

Deployment

Push your repo to GitHub.
Import the project in Vercel.
Set environment variables in Vercel's project settings.
Click Deploy.


Roadmap

 Multi-table JOIN support
 User authentication & saved queries
 Export charts as PNG/PDF
 Slack / email insight delivery
 Custom schema upload


License
MIT License

Acknowledgements

Supabase — open-source Firebase alternative
Recharts — composable charting library
Vercel — zero-config deployment
Anthropic Claude — AI-powered SQL generation

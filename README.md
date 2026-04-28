#  AI-Powered Business Analytics Copilot

> Turn plain English into business insights instantly.  
> Ask questions → Generate SQL → Query database → Visualize results → Get insights.

---

##  Live Demo

🔗 https://ai-analytics-copilot.vercel.app

---

##  Preview

![Dashboard Preview] (https://via.placeholder.com/1200x600?text=AI+Analytics+Copilot+Dashboard)

---

##  Features

-  **Natural Language to SQL**
  - Ask business questions in plain English
  - Converts queries into optimized PostgreSQL SQL

-  **Real-Time Database Querying**
  - Connected to Supabase PostgreSQL
  - Executes SQL dynamically via backend API

- **Automatic Data Visualization**
  - Bar Chart → comparisons  
  - Pie Chart → category distribution  
  - Line Chart → time trends  

-  **KPI Dashboard**
  - Total Revenue  
  - Total Orders  
  - Total Customers  

-  **AI Insight Generation**
  - Summarizes query results into business insights

-  **Full-Stack Architecture**
  - Frontend + Backend in a single Next.js app

-  **Production Deployment**
  - Hosted on Vercel with API routes

---

## 🧠 How It Works

```mermaid
graph TD
A[User Question] --> B[Backend API]
B --> C[SQL Generation]
C --> D[Supabase PostgreSQL]
D --> E[Data Returned]
E --> F[Charts + KPI + Insights]
``` id="o3e1c1"


---

##  Tech Stack

###  Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Recharts

### ⚙️ Backend
- Next.js API Routes
- Supabase (PostgreSQL)

###  AI (Extensible)
- Gemini API (optional)
- Rule-based fallback SQL generator

###  Deployment
- Vercel

---

##  Project Structure
app/
├── page.tsx # Main dashboard UI
└── api/
└── query/ # SQL generation + execution API

lib/
└── supabase.ts # Supabase client

---

##  Setup Instructions

### 1️ Clone the repo

```bash
git clone https://github.com/Thriguna333/ai-analytics-copilot.git
cd ai-analytics-copilot



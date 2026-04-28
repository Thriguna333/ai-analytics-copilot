'use client'

import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from 'recharts'

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4']

const suggestions = [
  'Show total revenue',
  'Show revenue by order date',
  'Show total sales by category',
  'Show orders per customer',
  'Which product category made the most sales?',
  'Show top customers by revenue',
]

const features = [
  'Natural language to SQL',
  'Supabase PostgreSQL analytics',
  'Auto chart generation',
  'Narrative business insights',
]

export default function Home() {
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAsk = async (customQuestion?: string) => {
    const finalQuestion = customQuestion || question
    if (!finalQuestion.trim()) return

    setQuestion(finalQuestion)
    setLoading(true)
    setResult(null)

    const res = await fetch('/api/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: finalQuestion }),
    })

    const data = await res.json()
    setResult(data)
    setLoading(false)
  }

  const chartData = result?.data || []
  const keys = chartData.length > 0 ? Object.keys(chartData[0]) : []
  const xKey = keys[0]
  const yKey = keys[1]

  const isTimeData = xKey?.toLowerCase().includes('date')
  const isCategoryData = typeof chartData?.[0]?.[xKey] === 'string'

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <div>
          <h1 className="text-xl font-bold">Analytics Copilot</h1>
          <p className="text-xs text-slate-400">
            AI-Powered Business Intelligence
          </p>
        </div>

        <div className="hidden gap-6 text-sm text-slate-300 md:flex">
          <span>Home</span>
          <span>Features</span>
          <span>Dashboard</span>
          <span>Insights</span>
        </div>
      </nav>

      <section className="px-8 py-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 inline-block rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-1 text-sm text-indigo-300">
            Text-to-SQL • Charts • Insights
          </p>

          <h2 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            AI-Powered Business Analytics Copilot
          </h2>

          <p className="mt-5 max-w-3xl text-lg text-slate-400">
            Ask business questions in natural language. The system generates SQL,
            runs it on Supabase PostgreSQL, creates charts, and summarizes insights.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="font-semibold">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 px-8 pb-10 lg:grid-cols-[360px_1fr]">
        <aside className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-bold">Ask your data</h3>
          <p className="mt-2 text-sm text-slate-400">
            Try analytics questions about revenue, products, categories, orders, and customers.
          </p>

          <textarea
            className="mt-5 h-32 w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-white outline-none focus:border-indigo-500"
            placeholder="Example: Show total sales by category"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={() => handleAsk()}
            disabled={loading}
            className="mt-4 w-full rounded-2xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500 disabled:opacity-60"
          >
            {loading ? 'Analyzing...' : 'Generate Analytics'}
          </button>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-slate-300">
              Suggested questions
            </p>

            <div className="space-y-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => handleAsk(item)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/10"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-white/5 p-6">
              <p className="text-sm text-slate-400">Database</p>
              <h3 className="mt-2 text-2xl font-bold">Supabase</h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-white/5 p-6">
              <p className="text-sm text-slate-400">Backend</p>
              <h3 className="mt-2 text-2xl font-bold">API Routes</h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/20 to-white/5 p-6">
              <p className="text-sm text-slate-400">Charts</p>
              <h3 className="mt-2 text-2xl font-bold">Recharts</h3>
            </div>
          </div>

          {!result && !loading && (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-400">
              Ask a question to generate analytics insights 📊
            </div>
          )}

          {loading && (
            <div className="rounded-3xl border border-indigo-500/30 bg-indigo-500/10 p-8">
              <p className="animate-pulse text-indigo-300">
                Thinking... generating SQL, querying database, and preparing visualization 🤖
              </p>
            </div>
          )}

          {result && !loading && (
            <>
              {result.error && (
                <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-300">
                  {result.error}
                </div>
              )}

              {result?.data?.[0] &&
                Object.keys(result.data[0]).length === 1 && (
                  <div className="rounded-3xl border border-indigo-500/30 bg-indigo-500/10 p-6">
                    <p className="text-sm text-indigo-300">Key Metric</p>
                    <h2 className="mt-2 text-4xl font-bold">
                      {String(Object.values(result.data[0])[0])}
                    </h2>
                  </div>
                )}

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold">Visualization</h3>
                <p className="text-sm text-slate-400">
                  Auto-selected chart based on result shape.
                </p>

                {chartData.length > 0 && yKey ? (
                  <div className="mt-4 h-[380px] rounded-2xl bg-slate-900 p-4">
                    <ResponsiveContainer width="100%" height="100%">
                      {isTimeData ? (
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey={xKey} />
                          <YAxis />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey={yKey}
                            stroke="#6366f1"
                            strokeWidth={3}
                          />
                        </LineChart>
                      ) : isCategoryData ? (
                        <PieChart>
                          <Pie
                            data={chartData}
                            dataKey={yKey}
                            nameKey={xKey}
                            cx="50%"
                            cy="50%"
                            outerRadius={130}
                            label
                          >
                            {chartData.map((_: any, index: number) => (
                              <Cell
                                key={index}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      ) : (
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey={xKey} />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey={yKey} fill="#6366f1" />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <p className="mt-4 text-slate-400">No chart data available.</p>
                )}
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold">AI Insight</h3>
                <p className="mt-3 text-slate-300">
                  {result.insight || 'Insight generated from query result.'}
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-bold">Generated SQL</h3>
                  <pre className="mt-4 max-h-80 overflow-auto rounded-2xl bg-black/40 p-4 text-sm text-green-300">
                    {result.sql}
                  </pre>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-bold">Raw Result</h3>
                  <pre className="mt-4 max-h-80 overflow-auto rounded-2xl bg-black/40 p-4 text-sm text-slate-300">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              </div>
            </>
          )}
        </section>
      </section>
    </main>
  )
}
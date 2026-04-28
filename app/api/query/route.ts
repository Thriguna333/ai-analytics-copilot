import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { GoogleGenAI } from '@google/genai'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null

const schema = {
  customers: ['id', 'name', 'email', 'city', 'country', 'created_at'],
  products: ['id', 'name', 'category', 'price', 'stock', 'created_at'],
  orders: ['id', 'customer_id', 'order_date', 'status', 'total_amount'],
  order_items: ['id', 'order_id', 'product_id', 'quantity', 'unit_price'],
}

function cleanSql(sql: string) {
  return sql
    .replace(/```sql/g, '')
    .replace(/```/g, '')
    .replace(/;/g, '')
    .trim()
}

function isSafeSelect(sql: string) {
  const lower = sql.toLowerCase()
  return (
    lower.startsWith('select') &&
    !lower.includes('insert') &&
    !lower.includes('update') &&
    !lower.includes('delete') &&
    !lower.includes('drop') &&
    !lower.includes('alter') &&
    !lower.includes('truncate')
  )
}

function fallbackSql(question: string) {
  const q = question.toLowerCase()

  if (q.includes('total revenue')) {
    return 'SELECT SUM(total_amount) AS total_revenue FROM orders'
  }

  if (q.includes('revenue by order date') || q.includes('revenue by date')) {
    return `
      SELECT order_date, SUM(total_amount) AS revenue
      FROM orders
      GROUP BY order_date
      ORDER BY order_date
    `
  }

  if (q.includes('sales by category') || q.includes('total sales by category')) {
    return `
      SELECT p.category, SUM(oi.quantity * oi.unit_price) AS total_sales
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      GROUP BY p.category
      ORDER BY total_sales DESC
    `
  }

  if (q.includes('orders per customer')) {
    return `
      SELECT c.name, COUNT(o.id) AS total_orders
      FROM customers c
      JOIN orders o ON c.id = o.customer_id
      GROUP BY c.name
      ORDER BY total_orders DESC
    `
  }

  return 'SELECT id, total_amount FROM orders'
}

export async function POST(req: Request) {
  try {
    const { question } = await req.json()

    let sql = ''

    if (ai) {
      try {
        const prompt = `
You are an expert PostgreSQL text-to-SQL generator.

Database schema:
${JSON.stringify(schema, null, 2)}

User question:
"${question}"

Rules:
- Return ONLY SQL.
- Use only SELECT queries.
- Do not use INSERT, UPDATE, DELETE, DROP, ALTER, TRUNCATE.
- Do not use markdown.
- Do not add explanation.
- Do not add semicolon.
- Use clear aliases.
- For revenue use orders.total_amount.
- For category sales join order_items with products.
- For customer analytics join orders with customers.
`

        const response = await ai.models.generateContent({
          model: 'gemini-2.0-flash',
          contents: prompt,
        })

        sql = cleanSql(response.text || '')
      } catch {
        sql = fallbackSql(question)
      }
    } else {
      sql = fallbackSql(question)
    }

    sql = cleanSql(sql)

    if (!isSafeSelect(sql)) {
      return NextResponse.json(
        { error: 'Unsafe SQL blocked', sql },
        { status: 400 }
      )
    }

    const { data, error } = await supabase.rpc('execute_sql', {
      query: sql,
    })

    if (error) {
      return NextResponse.json(
        { error: error.message, sql },
        { status: 500 }
      )
    }

    const insight =
      data && data.length > 0
        ? `The query "${question}" was converted into SQL, executed on the e-commerce database, and visualized automatically.`
        : `No records were found for "${question}".`

    return NextResponse.json({
      sql,
      data,
      insight,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    )
  }
}
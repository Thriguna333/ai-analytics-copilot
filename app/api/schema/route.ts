import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const tables = ['customers', 'products', 'orders', 'order_items']

  const schema: any = {}

  for (const table of tables) {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .limit(1)

    if (error) {
      return NextResponse.json({ error: error.message })
    }

    if (data && data.length > 0) {
      schema[table] = Object.keys(data[0])
    } else {
      schema[table] = []
    }
  }

  return NextResponse.json(schema)
}
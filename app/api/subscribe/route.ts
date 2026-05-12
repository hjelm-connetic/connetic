import { NextRequest, NextResponse } from 'next/server'
const POWER_AUTOMATE_URL = "https://default68b56f9d9187490b96e8e289ad4387.a4.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/f844aa38cf8c41309a502678647521de/triggers/manual/paths/invoke?api-version=1"
export async function POST(req: NextRequest) {
  const body = await req.json()
  
  const response = await fetch(POWER_AUTOMATE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    return NextResponse.json({ error: 'Flow trigger failed' }, { status: response.status })
  }
  console.log('respones', response)

  return NextResponse.json({ success: true })
}

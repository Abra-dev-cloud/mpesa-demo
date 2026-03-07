import { NextResponse } from 'next/server'
import { getDarajaToken } from '@/lib/daraja'

export async function GET() {
  try {
    const token = await getDarajaToken()
    return NextResponse.json({ token })
  } catch (error) {
    console.error('Token error:', error)
    return NextResponse.json({ error: 'Failed to get access token' }, { status: 500 })
  }
}

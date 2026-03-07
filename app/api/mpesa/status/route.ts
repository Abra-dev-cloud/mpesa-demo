import { NextRequest, NextResponse } from 'next/server'
import { getTransaction } from '@/lib/daraja'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const checkoutRequestId = searchParams.get('id')

  if (!checkoutRequestId) {
    return NextResponse.json({ error: 'Missing checkout request ID' }, { status: 400 })
  }

  const transaction = getTransaction(checkoutRequestId)

  if (!transaction) {
    return NextResponse.json({ status: 'pending' })
  }

  return NextResponse.json({
    status: transaction.status,
    mpesaReceiptNumber: transaction.mpesaReceiptNumber,
    resultDesc: transaction.resultDesc,
    amount: transaction.amount,
    phone: transaction.phone,
  })
}

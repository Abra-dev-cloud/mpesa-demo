import { NextRequest, NextResponse } from 'next/server'
import { updateTransaction } from '@/lib/daraja'
import { CallbackPayload } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const payload: CallbackPayload = await request.json()
    const { stkCallback } = payload.Body

    const {
      CheckoutRequestID,
      ResultCode,
      ResultDesc,
      CallbackMetadata,
    } = stkCallback

    if (ResultCode === 0 && CallbackMetadata) {
      // Payment successful — extract metadata
      const items = CallbackMetadata.Item
      const get = (name: string) => items.find((i) => i.Name === name)?.Value

      const mpesaReceiptNumber = get('MpesaReceiptNumber') as string
      const amount = get('Amount') as number
      const phone = get('PhoneNumber') as string
      const transactionDate = get('TransactionDate') as string

      updateTransaction(CheckoutRequestID, {
        status: 'success',
        mpesaReceiptNumber,
        resultDesc: ResultDesc,
      })

      console.log(`✅ Payment success | Receipt: ${mpesaReceiptNumber} | Amount: ${amount} | Phone: ${phone} | Date: ${transactionDate}`)
    } else {
      // Payment failed or cancelled
      updateTransaction(CheckoutRequestID, {
        status: 'failed',
        resultDesc: ResultDesc,
      })

      console.log(`❌ Payment failed | Code: ${ResultCode} | Desc: ${ResultDesc}`)
    }

    // Safaricom requires a 200 response with this exact body
    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' })
  } catch (error) {
    console.error('Callback error:', error)
    // Still return 200 so Safaricom doesn't retry
    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' })
  }
}

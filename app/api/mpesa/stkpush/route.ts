import { NextRequest, NextResponse } from 'next/server'
import {
  getDarajaToken,
  generatePassword,
  getTimestamp,
  normalizePhone,
  validatePhone,
  storeTransaction,
  DARAJA_BASE,
} from '@/lib/daraja'
import { STKPushRequest } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: STKPushRequest = await request.json()
    const { phone, amount, description = 'Payment' } = body

    // Validate inputs
    if (!phone || !amount) {
      return NextResponse.json({ error: 'Phone and amount are required' }, { status: 400 })
    }

    if (amount < 1 || amount > 150000) {
      return NextResponse.json(
        { error: 'Amount must be between KES 1 and KES 150,000' },
        { status: 400 }
      )
    }

    const { valid, error: phoneError } = validatePhone(phone)
    if (!valid) {
      return NextResponse.json({ error: phoneError }, { status: 400 })
    }

    const normalizedPhone = normalizePhone(phone)
    const timestamp = getTimestamp()
    const password = generatePassword(timestamp)
    const shortcode = process.env.MPESA_SHORTCODE!
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!

    // Get OAuth token
    const token = await getDarajaToken()

    // Initiate STK Push
    const stkRes = await fetch(`${DARAJA_BASE}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerBuyGoodsOnline',
        // CustomerPayBillOnline — use this for Paybill
        // CustomerBuyGoodsOnline — use this for Till
        Amount: Math.ceil(amount),
        PartyA: normalizedPhone,
        PartyB: shortcode,
        PhoneNumber: normalizedPhone,
        CallBackURL: `${baseUrl}/api/mpesa/callback`,
        AccountReference: 'Demo',
        TransactionDesc: description.slice(0, 13), // Daraja max 13 chars
      }),
    })

    const stkData = await stkRes.json()

    if (stkData.ResponseCode !== '0') {
      return NextResponse.json(
        { error: stkData.errorMessage || stkData.ResponseDescription || 'STK push failed' },
        { status: 400 }
      )
    }

    // Store pending transaction
    storeTransaction({
      id: `txn_${Date.now()}`,
      checkoutRequestId: stkData.CheckoutRequestID,
      phone: normalizedPhone,
      amount: Math.ceil(amount),
      status: 'pending',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    })

    return NextResponse.json({
      success: true,
      checkoutRequestId: stkData.CheckoutRequestID,
      merchantRequestId: stkData.MerchantRequestID,
      message: stkData.CustomerMessage || 'STK push sent. Check your phone.',
    })
  } catch (error) {
    console.error('STK Push error:', error)
    return NextResponse.json({ error: 'Failed to initiate payment' }, { status: 500 })
  }
}

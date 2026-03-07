'use client'

import { useState, useRef, useCallback } from 'react'
import { PaymentStatus } from '@/lib/types'

const POLL_INTERVAL = 3000   // poll every 3s
const TIMEOUT_MS   = 90000  // 90s timeout

export function usePayment() {
  const [status, setStatus]         = useState<PaymentStatus>('idle')
  const [checkoutId, setCheckoutId] = useState<string | null>(null)
  const [error, setError]           = useState<string | null>(null)
  const [receiptNumber, setReceiptNumber] = useState<string | null>(null)
  const [resultDesc, setResultDesc] = useState<string | null>(null)
  const [paidAmount, setPaidAmount] = useState<number | null>(null)
  const [paidPhone, setPaidPhone]   = useState<string | null>(null)

  const pollRef    = useRef<NodeJS.Timeout>()
  const timeoutRef = useRef<NodeJS.Timeout>()

  const stopPolling = useCallback(() => {
    clearInterval(pollRef.current)
    clearTimeout(timeoutRef.current)
  }, [])

  const pollStatus = useCallback((id: string) => {
    pollRef.current = setInterval(async () => {
      try {
        const res  = await fetch(`/api/mpesa/status?id=${id}`)
        const data = await res.json()

        if (data.status === 'success') {
          stopPolling()
          setReceiptNumber(data.mpesaReceiptNumber)
          setPaidAmount(data.amount)
          setPaidPhone(data.phone)
          setStatus('success')
        } else if (data.status === 'failed') {
          stopPolling()
          setResultDesc(data.resultDesc || 'Payment failed or was cancelled')
          setStatus('failed')
        }
        // still 'pending' → keep polling
      } catch {
        // network hiccup — keep polling
      }
    }, POLL_INTERVAL)

    // Hard timeout
    timeoutRef.current = setTimeout(() => {
      stopPolling()
      setStatus('timeout')
    }, TIMEOUT_MS)
  }, [stopPolling])

  const initiate = useCallback(async (phone: string, amount: number, description?: string) => {
    setStatus('requesting')
    setError(null)
    setCheckoutId(null)
    setReceiptNumber(null)
    setResultDesc(null)

    try {
      const res  = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, amount, description }),
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to send payment request')
        setStatus('failed')
        return
      }

      setCheckoutId(data.checkoutRequestId)
      setStatus('waiting')
      pollStatus(data.checkoutRequestId)
    } catch {
      setError('Network error. Please try again.')
      setStatus('failed')
    }
  }, [pollStatus])

  const reset = useCallback(() => {
    stopPolling()
    setStatus('idle')
    setError(null)
    setCheckoutId(null)
    setReceiptNumber(null)
    setResultDesc(null)
    setPaidAmount(null)
    setPaidPhone(null)
  }, [stopPolling])

  return {
    status, checkoutId, error,
    receiptNumber, resultDesc, paidAmount, paidPhone,
    initiate, reset,
  }
}

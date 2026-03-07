'use client'

import { Smartphone, CheckCircle2, XCircle, Clock, RefreshCw } from 'lucide-react'
import { PaymentStatus } from '@/lib/types'
import { formatKES } from '@/lib/daraja'

interface PaymentStatusScreenProps {
  status: PaymentStatus
  phone: string
  amount: string
  receiptNumber: string | null
  resultDesc: string | null
  paidAmount: number | null
  paidPhone: string | null
  error: string | null
  onReset: () => void
}

export default function PaymentStatusScreen({
  status, phone, amount, receiptNumber,
  resultDesc, paidAmount, paidPhone, error, onReset,
}: PaymentStatusScreenProps) {

  if (status === 'requesting') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-5 animate-fade-in">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-mpesa-green/20 border-t-mpesa-green animate-spin" />
        </div>
        <div className="text-center">
          <p className="font-display font-bold text-mpesa-dark text-lg">Sending Request</p>
          <p className="text-sm text-mpesa-slate mt-1">Connecting to M-Pesa...</p>
        </div>
      </div>
    )
  }

  if (status === 'waiting') {
    return (
      <div className="flex flex-col items-center justify-center py-10 gap-6 animate-fade-in">
        {/* Animated phone */}
        <div className="relative">
          <div className="animate-pulse-ring w-20 h-20 rounded-full bg-mpesa-green
                          flex items-center justify-center shadow-green">
            <Smartphone size={32} className="text-white" />
          </div>
          {/* Ripple rings */}
          <div className="absolute inset-0 rounded-full border-2 border-mpesa-green/40 animate-ping" />
        </div>

        <div className="text-center space-y-2">
          <p className="font-display font-bold text-mpesa-dark text-xl">Check Your Phone</p>
          <p className="text-sm text-mpesa-slate max-w-xs leading-relaxed">
            An M-Pesa prompt has been sent to{' '}
            <span className="font-semibold text-mpesa-dark">{phone}</span>.
            Enter your PIN to complete the payment.
          </p>
          <div className="inline-flex items-center gap-1.5 bg-mpesa-amber-light border border-mpesa-amber/30
                          text-mpesa-amber text-xs font-sans font-semibold px-3 py-1.5 rounded-full mt-1">
            <Clock size={11} />
            Waiting for confirmation...
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xs">
          <div className="h-1 bg-mpesa-slate-light rounded-full overflow-hidden">
            <div className="h-full bg-mpesa-green rounded-full animate-progress" />
          </div>
          <p className="text-xs text-mpesa-slate/60 text-center mt-2 font-sans">
            Request expires in 90 seconds
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-mpesa-green animate-bounce-dot"
              style={{ animationDelay: `${i * 0.16}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-10 gap-6 animate-slide-up">
        {/* Success icon */}
        <div className="w-20 h-20 rounded-full bg-mpesa-green
                        flex items-center justify-center shadow-green">
          <CheckCircle2 size={40} className="text-white" strokeWidth={2.5} />
        </div>

        <div className="text-center">
          <p className="font-display font-bold text-mpesa-dark text-2xl">Payment Received!</p>
          <p className="text-sm text-mpesa-slate mt-1">Transaction completed successfully</p>
        </div>

        {/* Receipt card */}
        <div className="w-full bg-mpesa-green-light border border-mpesa-green/20 rounded-2xl p-5 space-y-3">
          {[
            { label: 'Amount', value: paidAmount ? formatKES(paidAmount) : formatKES(parseFloat(amount)) },
            { label: 'Phone', value: paidPhone ? `+${paidPhone}` : phone },
            { label: 'Receipt No.', value: receiptNumber || '—' },
            { label: 'Status', value: '✓ Confirmed' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs font-sans text-mpesa-slate uppercase tracking-wider">{label}</span>
              <span className={`text-sm font-sans font-bold
                               ${label === 'Status' ? 'text-mpesa-green' : 'text-mpesa-dark'}`}>
                {value}
              </span>
            </div>
          ))}
        </div>

        <button onClick={onReset} className="btn-primary w-full">
          <RefreshCw size={15} />
          Make Another Payment
        </button>
      </div>
    )
  }

  if (status === 'failed' || status === 'timeout' || status === 'cancelled') {
    const messages = {
      failed: { title: 'Payment Failed', desc: resultDesc || error || 'The payment could not be completed.' },
      timeout: { title: 'Request Timed Out', desc: 'No response was received in 90 seconds. Please try again.' },
      cancelled: { title: 'Payment Cancelled', desc: 'The payment was cancelled.' },
    }
    const { title, desc } = messages[status] || messages.failed

    return (
      <div className="flex flex-col items-center justify-center py-10 gap-6 animate-slide-up">
        <div className="w-20 h-20 rounded-full bg-mpesa-red/10 border-2 border-mpesa-red/30
                        flex items-center justify-center">
          <XCircle size={40} className="text-mpesa-red" strokeWidth={1.5} />
        </div>

        <div className="text-center">
          <p className="font-display font-bold text-mpesa-dark text-xl">{title}</p>
          <p className="text-sm text-mpesa-slate mt-2 max-w-xs leading-relaxed">{desc}</p>
        </div>

        <button onClick={onReset} className="btn-primary w-full">
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    )
  }

  return null
}

'use client'

import { useState } from 'react'
import {
  Shield, Zap, Code2, Github,
  ChevronRight, ExternalLink, AlertTriangle,
} from 'lucide-react'
import { usePayment } from '@/hooks/usePayment'
import { validatePhone } from '@/lib/daraja'
import PhoneInput from '@/components/PhoneInput'
import AmountInput from '@/components/AmountInput'
import PaymentStatusScreen from '@/components/PaymentStatusScreen'

export default function HomePage() {
  const [phone, setPhone]       = useState('')
  const [amount, setAmount]     = useState('')
  const [desc, setDesc]         = useState('')
  const [showCode, setShowCode] = useState(false)

  const {
    status, error,
    receiptNumber, resultDesc, paidAmount, paidPhone,
    initiate, reset,
  } = usePayment()

  const isIdle = status === 'idle'
  const isActive = ['requesting', 'waiting'].includes(status)
  const isDone = ['success', 'failed', 'timeout', 'cancelled'].includes(status)

  const phoneValid = validatePhone(phone).valid
  const amountNum  = parseFloat(amount)
  const amountValid = !isNaN(amountNum) && amountNum >= 1 && amountNum <= 150000
  const canSubmit  = phoneValid && amountValid && isIdle

  const handleSubmit = () => {
    if (!canSubmit) return
    initiate(phone, amountNum, desc || 'M-Pesa Demo')
  }

  return (
    <div className="min-h-screen">
      {/* Sandbox banner */}
      <div className="bg-mpesa-amber text-white text-center py-2 px-4">
        <div className="flex items-center justify-center gap-2 text-xs font-sans font-semibold">
          <AlertTriangle size={12} />
          SANDBOX MODE — No real money is charged. Using Safaricom test environment.
        </div>
      </div>

      {/* Nav */}
      <nav className="bg-white border-b border-mpesa-border px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* M-Pesa-inspired logo */}
            <div className="w-8 h-8 rounded-lg bg-mpesa-green flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">M</span>
            </div>
            <div>
              <span className="font-display font-bold text-mpesa-dark">M-Pesa</span>
              <span className="font-sans text-mpesa-slate text-sm ml-1.5">STK Push Demo</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://developer.safaricom.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-sans text-mpesa-slate
                         hover:text-mpesa-green transition-colors"
            >
              <ExternalLink size={12} />
              Daraja Docs
            </a>
            <a
              href="https://github.com/Abra-dev-cloud"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-sans font-semibold
                         text-mpesa-dark border border-mpesa-border px-3 py-1.5 rounded-lg
                         hover:border-mpesa-green hover:text-mpesa-green transition-colors"
            >
              <Github size={13} />
              GitHub
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Left — hero info */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-mpesa-green-light text-mpesa-green
                            text-xs font-sans font-bold px-3 py-1.5 rounded-full mb-5 border border-mpesa-green/20">
              <Zap size={11} />
              Live Daraja API Integration
            </div>

            <h1 className="font-display text-4xl lg:text-5xl font-bold text-mpesa-dark leading-tight mb-4">
              M-Pesa STK Push<br />
              <span className="text-mpesa-green italic">in Action</span>
            </h1>

            <p className="text-mpesa-slate font-sans text-base leading-relaxed mb-8 max-w-md">
              A production-ready integration of Safaricom's Daraja API.
              Enter a phone number and amount — an STK push prompt fires immediately.
            </p>

            {/* Feature list */}
            <div className="space-y-3 mb-8">
              {[
                { icon: <Zap size={14} />, text: 'Real Daraja API — sandbox environment' },
                { icon: <Shield size={14} />, text: 'OAuth2 token generation + secure passkey' },
                { icon: <Code2 size={14} />, text: 'Callback URL handler + status polling' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-mpesa-green-light text-mpesa-green flex items-center justify-center flex-shrink-0">
                    {icon}
                  </div>
                  <span className="text-sm font-sans text-mpesa-dark">{text}</span>
                </div>
              ))}
            </div>

            {/* Flow diagram */}
            <div className="card p-4">
              <p className="text-xs font-sans font-bold text-mpesa-slate uppercase tracking-wider mb-3">
                Payment Flow
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  'Get Token', 'STK Push', 'Phone Prompt',
                  'User PIN', 'Callback', 'Confirmed',
                ].map((step, i, arr) => (
                  <div key={step} className="flex items-center gap-2">
                    <div className={`text-xs font-mono px-2.5 py-1 rounded-full border font-semibold
                                     ${i === 0 ? 'bg-mpesa-green text-white border-mpesa-green'
                                       : i === arr.length - 1 ? 'bg-mpesa-green-light text-mpesa-green border-mpesa-green/30'
                                       : 'bg-white text-mpesa-slate border-mpesa-border'}`}>
                      {step}
                    </div>
                    {i < arr.length - 1 && (
                      <ChevronRight size={12} className="text-mpesa-slate/40 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Code snippet toggle */}
            <button
              onClick={() => setShowCode(!showCode)}
              className="mt-4 flex items-center gap-2 text-sm font-sans text-mpesa-green font-semibold
                         hover:underline transition-colors"
            >
              <Code2 size={14} />
              {showCode ? 'Hide' : 'View'} STK push code snippet
            </button>

            {showCode && (
              <div className="mt-3 card overflow-hidden animate-fade-in">
                <div className="bg-mpesa-dark px-4 py-2 flex items-center justify-between">
                  <span className="font-mono text-xs text-white/60">stkpush/route.ts</span>
                  <span className="text-xs font-mono text-mpesa-green">TypeScript</span>
                </div>
                <pre className="bg-mpesa-dark text-green-400 font-mono text-xs p-4 overflow-x-auto leading-relaxed">
{`const res = await fetch(
  \`\${DARAJA_BASE}/mpesa/stkpush/v1/processrequest\`,
  {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${token}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,  // base64(shortcode+passkey+ts)
      Timestamp: timestamp,
      TransactionType: 'CustomerBuyGoodsOnline',
      Amount: amount,
      PartyA: phone,       // customer number
      PartyB: shortcode,
      PhoneNumber: phone,
      CallBackURL: \`\${baseUrl}/api/mpesa/callback\`,
      AccountReference: 'Demo',
    }),
  }
)`}
                </pre>
              </div>
            )}
          </div>

          {/* Right — payment card */}
          <div className="animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="card p-6 lg:p-8">
              {/* Card header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-bold text-mpesa-dark text-xl">
                    {isIdle ? 'Send Payment' : isDone ? 'Payment Status' : 'Processing'}
                  </h2>
                  <p className="text-xs text-mpesa-slate font-sans mt-0.5">
                    Sandbox — test environment only
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-mpesa-green-light border border-mpesa-green/20
                                text-mpesa-green text-[10px] font-sans font-bold px-2.5 py-1 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-mpesa-green animate-pulse" />
                  SANDBOX
                </div>
              </div>

              {/* Status screen or form */}
              {(isActive || isDone) ? (
                <PaymentStatusScreen
                  status={status}
                  phone={phone}
                  amount={amount}
                  receiptNumber={receiptNumber}
                  resultDesc={resultDesc}
                  paidAmount={paidAmount}
                  paidPhone={paidPhone}
                  error={error}
                  onReset={reset}
                />
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <PhoneInput value={phone} onChange={setPhone} disabled={isActive} />
                  <AmountInput value={amount} onChange={setAmount} disabled={isActive} />

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-sans font-semibold text-mpesa-dark/60 uppercase tracking-wider">
                      Description (optional)
                    </label>
                    <input
                      type="text"
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="e.g. Order #1234, Subscription..."
                      maxLength={13}
                      className="w-full px-3.5 py-3.5 rounded-xl border border-mpesa-border text-sm
                                 font-sans bg-white placeholder:text-mpesa-slate/40
                                 focus:outline-none focus:border-mpesa-green focus:ring-2 focus:ring-mpesa-green/15
                                 transition-all duration-150"
                    />
                    <p className="text-xs text-mpesa-slate/50 font-sans">Max 13 characters (Daraja limit)</p>
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="btn-primary w-full py-4 text-base"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="font-display font-bold text-xs">M</span>
                    </div>
                    Pay with M-Pesa
                  </button>

                  {error && (
                    <div className="flex items-start gap-2 p-3 bg-mpesa-red-light border border-mpesa-red/20
                                    rounded-xl text-sm text-mpesa-red font-sans">
                      <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                      {error}
                    </div>
                  )}

                  {/* Security note */}
                  <div className="flex items-center gap-2 pt-2">
                    <Shield size={12} className="text-mpesa-slate/50" />
                    <p className="text-xs text-mpesa-slate/50 font-sans">
                      Secured by Safaricom Daraja API · No card details stored
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Go live card */}
            <div className="mt-4 card p-4 border-l-4 border-l-mpesa-green">
              <p className="text-xs font-sans font-bold text-mpesa-dark mb-1">
                🚀 Going Live?
              </p>
              <p className="text-xs text-mpesa-slate font-sans leading-relaxed">
                Swap 4 env vars in <code className="font-mono bg-mpesa-slate-light px-1 rounded">.env.local</code>:
                {' '}<code className="font-mono text-mpesa-green text-[10px]">CONSUMER_KEY</code>,
                {' '}<code className="font-mono text-mpesa-green text-[10px]">CONSUMER_SECRET</code>,
                {' '}<code className="font-mono text-mpesa-green text-[10px]">SHORTCODE</code>,
                {' '}<code className="font-mono text-mpesa-green text-[10px]">PASSKEY</code>.
                {' '}Zero code changes needed.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-mpesa-border mt-16 py-8">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center
                        justify-between gap-4 text-xs text-mpesa-slate font-sans">
          <p>Built by <a href="https://abraham-portfolio-blush.vercel.app" className="text-mpesa-green hover:underline font-semibold">Abraham Cheruiyot</a> · Nairobi, Kenya</p>
          <div className="flex items-center gap-4">
            <a href="https://developer.safaricom.co.ke" target="_blank" rel="noopener noreferrer"
               className="hover:text-mpesa-green transition-colors">Daraja API</a>
            <a href="https://github.com/Abra-dev-cloud" target="_blank" rel="noopener noreferrer"
               className="hover:text-mpesa-green transition-colors flex items-center gap-1">
              <Github size={11} /> Source Code
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

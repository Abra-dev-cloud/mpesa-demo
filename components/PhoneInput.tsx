'use client'

import { useState } from 'react'
import { Phone, CheckCircle2, AlertCircle } from 'lucide-react'
import { validatePhone, normalizePhone } from '@/lib/daraja'

interface PhoneInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export default function PhoneInput({ value, onChange, disabled }: PhoneInputProps) {
  const [touched, setTouched] = useState(false)

  const { valid, error } = touched && value
    ? validatePhone(value)
    : { valid: false, error: undefined }

  const showValid   = touched && value && valid
  const showInvalid = touched && value && !valid

  const normalized = showValid ? normalizePhone(value) : null

  return (
    <div className="space-y-1.5">
      <label className="text-xs font-sans font-semibold text-mpesa-dark/60 uppercase tracking-wider">
        Phone Number
      </label>
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <Phone size={15} className="text-mpesa-slate" />
          <span className="text-sm font-sans text-mpesa-slate border-r border-mpesa-border pr-2">
            🇰🇪
          </span>
        </div>
        <input
          type="tel"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          disabled={disabled}
          placeholder="0712 345 678"
          className={`w-full pl-20 pr-10 py-3.5 rounded-xl border text-sm font-sans
                      transition-all duration-150 outline-none bg-white
                      placeholder:text-mpesa-slate/40
                      disabled:bg-mpesa-slate-light disabled:cursor-not-allowed
                      ${showInvalid
                        ? 'border-mpesa-red focus:border-mpesa-red focus:ring-2 focus:ring-mpesa-red/15'
                        : showValid
                          ? 'border-mpesa-green focus:border-mpesa-green focus:ring-2 focus:ring-mpesa-green/15'
                          : 'border-mpesa-border focus:border-mpesa-green focus:ring-2 focus:ring-mpesa-green/15'
                      }`}
        />
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
          {showValid && <CheckCircle2 size={16} className="text-mpesa-green" />}
          {showInvalid && <AlertCircle size={16} className="text-mpesa-red" />}
        </div>
      </div>

      {showInvalid && (
        <p className="text-xs text-mpesa-red font-sans flex items-center gap-1">
          <AlertCircle size={11} /> {error}
        </p>
      )}
      {showValid && normalized && (
        <p className="text-xs text-mpesa-green font-sans flex items-center gap-1">
          <CheckCircle2 size={11} /> Sending to +{normalized}
        </p>
      )}
      {!touched && (
        <p className="text-xs text-mpesa-slate/60 font-sans">
          Accepts 07XX, 01XX, +254, or 254 format
        </p>
      )}
    </div>
  )
}

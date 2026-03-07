'use client'

import { DollarSign } from 'lucide-react'

const PRESETS = [50, 100, 500, 1000, 2500, 5000]

interface AmountInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export default function AmountInput({ value, onChange, disabled }: AmountInputProps) {
  const num = parseFloat(value)
  const isValid = !isNaN(num) && num >= 1 && num <= 150000
  const showError = value && !isValid

  return (
    <div className="space-y-1.5">
      <label className="text-xs font-sans font-semibold text-mpesa-dark/60 uppercase tracking-wider">
        Amount (KES)
      </label>

      {/* Preset buttons */}
      <div className="grid grid-cols-6 gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onChange(String(preset))}
            disabled={disabled}
            className={`py-1.5 rounded-lg text-xs font-sans font-semibold border transition-all duration-150
                        disabled:opacity-50 disabled:cursor-not-allowed
                        ${parseFloat(value) === preset
                          ? 'bg-mpesa-green text-white border-mpesa-green shadow-green'
                          : 'bg-white text-mpesa-dark border-mpesa-border hover:border-mpesa-green hover:text-mpesa-green'
                        }`}
          >
            {preset >= 1000 ? `${preset / 1000}K` : preset}
          </button>
        ))}
      </div>

      {/* Custom input */}
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          <DollarSign size={15} className="text-mpesa-slate" />
          <span className="text-xs font-sans font-bold text-mpesa-slate border-r border-mpesa-border pr-2">
            KES
          </span>
        </div>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Enter custom amount"
          min={1}
          max={150000}
          className={`w-full pl-16 pr-4 py-3.5 rounded-xl border text-sm font-sans
                      transition-all duration-150 outline-none bg-white
                      placeholder:text-mpesa-slate/40
                      disabled:bg-mpesa-slate-light disabled:cursor-not-allowed
                      [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
                      ${showError
                        ? 'border-mpesa-red focus:border-mpesa-red focus:ring-2 focus:ring-mpesa-red/15'
                        : 'border-mpesa-border focus:border-mpesa-green focus:ring-2 focus:ring-mpesa-green/15'
                      }`}
        />
      </div>
      {showError && (
        <p className="text-xs text-mpesa-red font-sans">
          Amount must be between KES 1 and KES 150,000
        </p>
      )}
    </div>
  )
}

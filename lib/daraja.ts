import { TransactionRecord } from './types'

export const DARAJA_BASE = 'https://sandbox.safaricom.co.ke'
// When going live: 'https://api.safaricom.co.ke'

/**
 * Generate OAuth token from Daraja
 */
export async function getDarajaToken(): Promise<string> {
  const key = process.env.MPESA_CONSUMER_KEY!
  const secret = process.env.MPESA_CONSUMER_SECRET!
  const credentials = Buffer.from(`${key}:${secret}`).toString('base64')

  const res = await fetch(
    `${DARAJA_BASE}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: { Authorization: `Basic ${credentials}` },
      cache: 'no-store',
    }
  )

  if (!res.ok) {
    throw new Error(`Token fetch failed: ${res.status}`)
  }

  const data = await res.json()
  return data.access_token
}

/**
 * Generate STK Push password (Base64 of shortcode + passkey + timestamp)
 */
export function generatePassword(timestamp: string): string {
  const shortcode = process.env.MPESA_SHORTCODE!
  const passkey = process.env.MPESA_PASSKEY!
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64')
}

/**
 * Format timestamp: YYYYMMDDHHmmss
 */
export function getTimestamp(): string {
  return new Date()
    .toISOString()
    .replace(/[-:T.Z]/g, '')
    .slice(0, 14)
}

/**
 * Normalize Kenyan phone number to 2547XXXXXXXX format
 */
export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/\s+/g, '').replace(/[^\d+]/g, '')
  if (cleaned.startsWith('+254')) return cleaned.slice(1)
  if (cleaned.startsWith('254')) return cleaned
  if (cleaned.startsWith('07') || cleaned.startsWith('01')) return `254${cleaned.slice(1)}`
  if (cleaned.startsWith('7') || cleaned.startsWith('1')) return `254${cleaned}`
  return cleaned
}

/**
 * Validate Kenyan phone number
 */
export function validatePhone(phone: string): { valid: boolean; error?: string } {
  const normalized = normalizePhone(phone)
  if (normalized.length !== 12) return { valid: false, error: 'Invalid phone number length' }
  if (!normalized.startsWith('254')) return { valid: false, error: 'Must be a Kenyan number' }
  const subscriber = normalized.slice(3)
  if (!['7', '1'].includes(subscriber[0])) {
    return { valid: false, error: 'Invalid Safaricom/Airtel number' }
  }
  return { valid: true }
}

// In-memory transaction store (use Redis/DB in production)
const transactions = new Map<string, TransactionRecord>()

export function storeTransaction(record: TransactionRecord) {
  transactions.set(record.checkoutRequestId, record)
}

export function getTransaction(checkoutRequestId: string): TransactionRecord | undefined {
  return transactions.get(checkoutRequestId)
}

export function updateTransaction(checkoutRequestId: string, updates: Partial<TransactionRecord>) {
  const existing = transactions.get(checkoutRequestId)
  if (existing) {
    transactions.set(checkoutRequestId, { ...existing, ...updates, updatedAt: Date.now() })
  }
}

export function formatKES(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

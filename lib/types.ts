export type PaymentStatus =
  | 'idle'
  | 'requesting'
  | 'waiting'
  | 'success'
  | 'failed'
  | 'timeout'
  | 'cancelled'

export interface STKPushRequest {
  phone: string
  amount: number
  description?: string
}

export interface STKPushResponse {
  success: boolean
  checkoutRequestId?: string
  merchantRequestId?: string
  message?: string
  error?: string
}

export interface CallbackPayload {
  Body: {
    stkCallback: {
      MerchantRequestID: string
      CheckoutRequestID: string
      ResultCode: number
      ResultDesc: string
      CallbackMetadata?: {
        Item: Array<{ Name: string; Value?: string | number }>
      }
    }
  }
}

export interface PaymentResult {
  status: 'success' | 'failed' | 'pending'
  resultCode?: number
  resultDesc?: string
  mpesaReceiptNumber?: string
  amount?: number
  phone?: string
  transactionDate?: string
}

export interface TransactionRecord {
  id: string
  checkoutRequestId: string
  phone: string
  amount: number
  status: PaymentResult['status']
  mpesaReceiptNumber?: string
  resultDesc?: string
  createdAt: number
  updatedAt: number
}

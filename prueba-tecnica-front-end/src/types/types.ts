export type Transaction = {
  id: string
  userId: string
  amount: string | number
  currency: string
  status: 'PENDING' | 'AUTHORIZED' | 'SETTLED' | 'FAILED' | 'REFUNDED'
  reference: string
  metadata?: any
  created_at: string
}
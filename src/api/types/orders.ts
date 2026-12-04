export type OrderFulfillmentStatus = 'preparing' | 'sent' | 'received'

export type OrderPaymentStatus = 'paid' | 'unpaid'

export type OrderLineItem = {
  bookId: string
  quantity: number
  priceSyp: number
  returnDueAt: string
}

export type Order = {
  id: string
  orderNumber: number
  borrowerName: string
  borrowerPhone: string
  deliveryAddress: string
  paymentMethod: string
  paymentStatus: OrderPaymentStatus
  fulfillmentStatus: OrderFulfillmentStatus
  createdAt: string
  items: OrderLineItem[]
}

export type OrderListParams = {
  fulfillment?: OrderFulfillmentStatus | 'all'
  payment?: OrderPaymentStatus | 'all'
}
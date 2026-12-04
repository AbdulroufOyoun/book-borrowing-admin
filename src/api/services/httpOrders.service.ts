import { apiClient } from '../client'
import type { IOrdersService } from '../contracts/orders.contract'
import type { Order, OrderFulfillmentStatus } from '../types'

export const httpOrdersService: IOrdersService = {
  list(params) {
    const qs = new URLSearchParams()
    if (params?.fulfillment) qs.set('fulfillment', params.fulfillment)
    if (params?.payment) qs.set('payment', params.payment)
    const query = qs.toString()
    return apiClient<Order[]>(`/orders${query ? `?${query}` : ''}`)
  },
  getByOrderNumber(orderNumber) {
    return apiClient<Order>(`/orders/${orderNumber}`)
  },
  updateFulfillment(id, status: OrderFulfillmentStatus) {
    return apiClient<Order>(`/orders/${id}/fulfillment`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  },
}
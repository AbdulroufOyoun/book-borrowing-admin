import type { IOrdersService } from '../contracts/orders.contract'
import type { Order, OrderFulfillmentStatus, OrderListParams } from '../types'
import { delay } from '../../lib/utils'
import { mockOrders } from './orders.data'

function filterOrders(params?: OrderListParams): Order[] {
  let rows = [...mockOrders].sort((a, b) => b.orderNumber - a.orderNumber)
  if (params?.fulfillment && params.fulfillment !== 'all') {
    rows = rows.filter((o) => o.fulfillmentStatus === params.fulfillment)
  }
  if (params?.payment && params.payment !== 'all') {
    rows = rows.filter((o) => o.paymentStatus === params.payment)
  }
  return rows
}

export const mockOrdersService: IOrdersService = {
  async list(params) {
    await delay(280)
    return filterOrders(params)
  },

  async getByOrderNumber(orderNumber) {
    await delay(220)
    const order = mockOrders.find((o) => o.orderNumber === orderNumber)
    if (!order) throw new Error('Order not found')
    return { ...order }
  },

  async updateFulfillment(id, status: OrderFulfillmentStatus) {
    await delay(200)
    const order = mockOrders.find((o) => o.id === id)
    if (!order) throw new Error('Order not found')
    order.fulfillmentStatus = status
    return { ...order }
  },
}
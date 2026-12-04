import type { Order, OrderFulfillmentStatus, OrderListParams } from '../types'

export interface IOrdersService {
  list(params?: OrderListParams): Promise<Order[]>
  getByOrderNumber(orderNumber: number): Promise<Order>
  updateFulfillment(id: string, status: OrderFulfillmentStatus): Promise<Order>
}
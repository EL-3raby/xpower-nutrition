import type { Coupon, Order } from '@/lib/types';

/**
 * Returns the net product sales amount for an order after discounts and excluding shipping fees.
 */
export function getOrderNetSales(order: Order): number {
  return Math.max(0, (order.totalPrice || 0) - (order.shippingCost || 0));
}

/**
 * Checks whether an order is eligible for affiliate commission (not cancelled and not payment-rejected).
 */
export function isValidAffiliateOrder(order: Order): boolean {
  return order.status !== 'cancelled' && order.paymentStatus !== 'rejected';
}

/**
 * Calculates the affiliate commission for a single order based on net product sales (excluding shipping).
 */
export function calculateOrderCommission(
  order: Order,
  affiliate: Pick<Coupon, 'commissionType' | 'commissionValue'>
): number {
  if (!isValidAffiliateOrder(order)) return 0;

  const commValue = affiliate.commissionValue || 0;
  if (affiliate.commissionType === 'percentage') {
    return getOrderNetSales(order) * (commValue / 100);
  }
  return commValue;
}

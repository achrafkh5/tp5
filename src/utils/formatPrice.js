/**
 * @file src/utils/formatPrice.js
 * @description Algerian Dinar (DZD) currency formatter and shipping calculator.
 * Formats numbers with thin-space thousands separators: "12 500 DZD".
 */

export const FREE_SHIPPING_THRESHOLD_DZD = 15000;
export const FLAT_SHIPPING_DZD = 600;

/**
 * Formats a numeric price in DZD with thin-space thousands grouping.
 * @param {number} amount
 * @param {boolean} withCurrency
 */
export function formatPrice(amount = 0, withCurrency = true) {
  const rounded = Math.round(Number(amount) || 0);
  const formatted = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  return withCurrency ? `${formatted} DZD` : formatted;
}

export function calculateShippingDzd(subtotal = 0) {
  if (subtotal <= 0 || subtotal >= FREE_SHIPPING_THRESHOLD_DZD) {
    return 0;
  }
  return FLAT_SHIPPING_DZD;
}

/** Prices stay "₹ TBC" until the client confirms them. */
export function formatPrice(price: number | null): string {
  return price === null ? '₹ TBC' : `₹ ${price.toLocaleString('en-IN')}`
}

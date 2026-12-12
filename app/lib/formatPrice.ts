import type { ProductCardProps } from "../types/index";
export default function formatPrice(price: ProductCardProps["price"]) {
  if (!price) {
    return null;
  }

  const amount = price.unit_amount_decimal ?? price.unit_amount;
  amount?.toString();
  if (amount === null) return null;
  const result = `$${amount.slice(0, -2)}.00`;
  return result;
}

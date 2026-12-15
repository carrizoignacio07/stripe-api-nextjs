export default function formatPrice(data: {
  currency: string;
  unit_amount: number | null;
  unit_amount_decimal: string | null;
} | null) {
  if (!data) {
    return null;
  }

  const amount = data.unit_amount ?? data.unit_amount_decimal;
  if (amount === null) return null;
  
  const amountNum = Number(amount);
  if (isNaN(amountNum)) return null;
  
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data.currency,
  }).format(amountNum / 100);
}

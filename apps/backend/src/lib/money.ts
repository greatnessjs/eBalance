/** Amounts are always in minor units (kobo) — never format a raw naira float. */
export function formatMoney(minorUnits: number, currency = "NGN"): string {
  const major = minorUnits / 100;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(major);
}

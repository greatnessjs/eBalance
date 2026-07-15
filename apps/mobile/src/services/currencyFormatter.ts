/** Amounts are always in minor units (kobo) — never format a raw naira float. */
export function formatMoney(minorUnits: number, currency = 'NGN'): string {
  const major = minorUnits / 100;
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(major);
}

export function formatCompactMoney(minorUnits: number, currency = 'NGN'): string {
  const major = minorUnits / 100;
  const symbol = currency === 'NGN' ? '₦' : currency;
  if (Math.abs(major) >= 1_000_000) return `${symbol}${(major / 1_000_000).toFixed(1)}M`;
  if (Math.abs(major) >= 1_000) return `${symbol}${(major / 1_000).toFixed(1)}K`;
  return `${symbol}${major.toFixed(0)}`;
}

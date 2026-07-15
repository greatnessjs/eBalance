/**
 * Mirrors the native Android allowlist (android/app/src/main/assets/bank_senders.json)
 * for DISPLAY purposes only — e.g. "Detected from GTBank" on the review screen.
 * The actual filter decision happens natively before anything crosses the
 * JS bridge, since SMS_RECEIVED fires whether or not JS is running.
 */
export const KNOWN_BANK_SENDERS: Record<string, string> = {
  gtbank: 'GTBank',
  gtworld: 'GTBank',
  accessbank: 'Access Bank',
  access: 'Access Bank',
  zenith: 'Zenith Bank',
  zenithbank: 'Zenith Bank',
  uba: 'UBA',
  ubaalert: 'UBA',
  firstbank: 'FirstBank',
  fbnmobile: 'FirstBank',
  opay: 'OPay',
  opayng: 'OPay',
  palmpay: 'PalmPay',
  moniepoint: 'Moniepoint',
  moniepointmfb: 'Moniepoint',
  wemabank: 'Wema Bank',
  alat: 'Wema Bank',
  sterlingbank: 'Sterling Bank',
  sterling: 'Sterling Bank',
  fcmb: 'FCMB',
  fidelitybank: 'Fidelity Bank',
  fidelity: 'Fidelity Bank',
  stanbicibtc: 'Stanbic IBTC',
  stanbic: 'Stanbic IBTC',
  unionbank: 'Union Bank',
  ubn: 'Union Bank',
  keystonebank: 'Keystone Bank',
  keystone: 'Keystone Bank',
};

export function displayNameForSender(sender?: string | null): string | null {
  if (!sender) return null;
  const normalized = sender.toLowerCase();
  const match = Object.entries(KNOWN_BANK_SENDERS).find(([key]) => normalized.includes(key));
  return match ? match[1] : null;
}

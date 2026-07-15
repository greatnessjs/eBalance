import { displayNameForSender } from '../src/services/bankSenderRegistry';

describe('displayNameForSender', () => {
  it('matches known bank sender IDs case-insensitively', () => {
    expect(displayNameForSender('GTBank')).toBe('GTBank');
    expect(displayNameForSender('gtworld')).toBe('GTBank');
    expect(displayNameForSender('OPayNG')).toBe('OPay');
  });

  it('returns null for unrecognized senders', () => {
    expect(displayNameForSender('+2348012345678')).toBeNull();
  });

  it('returns null when sender is missing', () => {
    expect(displayNameForSender(undefined)).toBeNull();
    expect(displayNameForSender(null)).toBeNull();
  });
});

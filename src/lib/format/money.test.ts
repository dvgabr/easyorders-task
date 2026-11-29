import { describe, expect, it } from 'vitest';
import { config } from '../../config';
import { formatAmount, formatMoney } from './money';

describe('money formatting', () => {
  it('falls back to the configured currency for amounts without one', () => {
    expect(formatAmount(0)).toBe(formatAmount(0, config.currency));
    expect(formatAmount(12.5)).toBe(formatAmount(12.5, config.currency));
  });

  it('formats fractional amounts with two decimals', () => {
    expect(formatAmount(12.5, config.currency)).toContain('12.50');
  });

  it('uses the currency carried by a Money value', () => {
    expect(formatMoney({ amount: 160, currency: 'EGP' })).toContain('EGP');
  });
});

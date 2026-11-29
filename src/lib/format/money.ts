import { config } from '../../config';
import type { Money } from '../../types/product';

export function formatAmount(amount: number, currency?: string): string {
  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: currency ?? config.currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatMoney(money: Money): string {
  return formatAmount(money.amount, money.currency);
}

export type CurrencyCode = 'INR' | 'USD' | 'AED' | 'SGD' | 'EUR' | 'GBP' | 'SAR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  exchangeRateToINR: number; // 1 Unit of Currency = X INR
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', exchangeRateToINR: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', exchangeRateToINR: 84.5 },
  AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', exchangeRateToINR: 23.0 },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', exchangeRateToINR: 64.0 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', exchangeRateToINR: 91.5 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', exchangeRateToINR: 109.0 },
  SAR: { code: 'SAR', symbol: 'SAR ', name: 'Saudi Riyal', exchangeRateToINR: 22.5 }
};

export function isSupportedCurrency(code: string): code is CurrencyCode {
  return Object.prototype.hasOwnProperty.call(CURRENCIES, code);
}

export function getSupportedCurrencies(): CurrencyConfig[] {
  return Object.values(CURRENCIES);
}

export function convertFromINR(
  amountINR: number,
  targetCurrency: CurrencyCode
): { formatted: string; raw: number } {
  const safeAmount = Number.isFinite(amountINR) ? Math.max(0, amountINR) : 0;
  const config = CURRENCIES[targetCurrency] || CURRENCIES.INR;
  if (config.code === 'INR') {
    return { formatted: `₹${safeAmount}`, raw: safeAmount };
  }
  const converted = +(safeAmount / config.exchangeRateToINR).toFixed(2);
  return { formatted: `${config.symbol}${converted}`, raw: converted };
}

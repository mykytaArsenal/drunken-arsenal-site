export const currencies = ['EUR'] as const;
export type ICurrency = (typeof currencies)[number];

export const defaultCurrency: ICurrency = 'EUR';

export const currencySymbols: Record<ICurrency, string> = {
  EUR: '€',
};

// Conversion rates (in production, these would come from an API)
export const conversionRates: Record<ICurrency, number> = {
  EUR: 1,
};

export function convertPrice(price: number, currency: ICurrency): number {
  return price * conversionRates[currency];
}

export function formatPrice(price: number, currency: ICurrency): string {
  const convertedPrice = convertPrice(price, currency);
  const symbol = currencySymbols[currency];

  return `${symbol}${convertedPrice.toFixed(2)}`;
}

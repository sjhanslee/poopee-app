type CurrencyCode = 'USD' | 'KRW';

export const getCurrencySymbol = (currencyCode: CurrencyCode) => {
  switch (currencyCode) {
    case 'USD':
      return '$';
    case 'KRW':
      return '₩';
    default: // nothing
      break;
  }
};

import { CurrencyCode, ItemInput } from '@types';

export const getCurrencySymbol = (currencyCode: CurrencyCode) => {
  switch (currencyCode) {
    case 'USD':
      return '$';
    case 'KRW':
      return '₩';
    case 'CAD':
      return 'C$';
    default: // nothing
      return '$WAGGGG';
  }
};

export const getPricePoint = (cheapestItem: ItemInput) => {
  const { currencyCode, price } = cheapestItem;
  const budget = Math.ceil(price);
  const currencySymbol = getCurrencySymbol(currencyCode);
  return `${currencySymbol}${budget}`;
};
// export const getPricePoint = (isFree: boolean, cheapestItemInfo: any) => {
//   if (isFree) return 'Free'; // todo: need to make this code dynamic using resources -> strings
//   const { currencyCode, price } = cheapestItemInfo;
//   const budget = Math.ceil(price);
//   const currencySymbol = getCurrencySymbol(currencyCode);
//   return `${currencySymbol}${budget}`;
// };

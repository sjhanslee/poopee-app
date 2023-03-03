import { CategoriesInput, Gender, GeneralCategory, RestroomFeature, RestroomType } from './place';

export * from './country';
export * from './place';

export type OpenStatus = 'open' | 'closed' | 'opens_soon'; // 'closes_soon', 'temporarily_closed', 'permanently_closed'
export type Filters = {
  genders: Gender[];
  restroomType: RestroomType[];
  restroomFeature: RestroomFeature[];
  categories: CategoriesInput; // ! delete
  // generalCategories: GeneralCategory[]; // ! use when ready
  // openStatuses: OpenStatus[];
  // minRating: number;
  // budget: [number, number];
  // maxDistance: number;
};
export type ButtonFilterCategory = 'genders' | 'restroomType' | 'restroomFeature';

export type ButtonType = 'contained' | 'outlined' | 'text';
export type ButtonTheme = 'primary' | 'secondary' | 'light_yellow' | 'light_gray' | 'dark_gray' | 'white'; // | 'transparent';

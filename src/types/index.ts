import { CategoriesInput, Gender, RestroomFeature, RestroomType } from './place';

export * from './country';
export * from './place';

export type OpenStatus = 'open' | 'closed' | 'opens_soon'; // 'closes_soon', 'temporarily_closed', 'permanently_closed'
export type Filters = {
  genders: Gender[];
  restroomTypes: RestroomType[];
  restroomFeatures: RestroomFeature[];
  categories: CategoriesInput[]; // ! use when ready
  // categories: CategoriesInput; // ! delete
  // openStatuses: OpenStatus[];
  // minRating: number;
  // budget: [number, number];
  // maxDistance: number;

  // openStatuses: ['open', 'closed', 'opens_soon'],
  // minRating: 4,
  // budget: [0, 10], // todo (after MVP): find out how to incorporate currencies with this
  // maxDistance: 400, // todo (after MVP: find out how to incorporate measuring unit system with this
};
export type ButtonFilterCategory = 'genders' | 'restroomTypes' | 'restroomFeatures';

export type ButtonType = 'contained' | 'outlined' | 'text';
export type ButtonTheme = 'primary' | 'secondary' | 'light_yellow' | 'light_gray' | 'dark_gray' | 'white'; // | 'transparent';

export type PermissionType = 'location' | 'camera' | 'photo_library';

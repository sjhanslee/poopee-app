import { Gender, RestroomFeature } from './place';

export * from './country';
export * from './place';

export type OpenStatus = 'open' | 'closed' | 'opens_soon'; // 'closes_soon', 'temporarily_closed', 'permanently_closed'
export type Filters = {
  genders: Gender[];
  // features: RestroomFeature[];
  // openStatuses: OpenStatus[];
  // categories: string[]; // ! add categories type
  // minRating: number;
  // budget: [number, number];
  // maxDistance: number;
};

export type ButtonType = 'contained' | 'outlined' | 'text';
export type ButtonTheme = 'primary' | 'secondary' | 'light_yellow' | 'light_gray' | 'dark_gray' | 'white'; // | 'transparent';

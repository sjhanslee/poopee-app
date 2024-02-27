import { CategoriesInput, Gender, RestroomFeature, RestroomType } from './place';

export * from './country';
export * from './place';

export type OpenStatus = 'opens_soon' | 'open' | 'closes_soon' | 'closed'; // 'temporarily_closed', 'permanently_closed'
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
export type ButtonTheme = 'primary' | 'secondary' | 'light_yellow' | 'light_gray' | 'dark_gray' | 'white' | 'danger'; // | 'transparent';

export type PermissionType = 'location' | 'camera' | 'photo_library';

export type ReviewState = 'approved' | 'pending' | 'rejected';
export type PublishState = 'published' | 'pending' | 'unpublished';

export type HeadingType = 'heading_small' | 'heading' | 'heading_medium' | 'heading_large';
export type LabelType = 'label' | 'label_small' | 'label_medium' | 'label_large';
export type BodyType = 'body_small' | 'body' | 'body_medium' | 'body_large';

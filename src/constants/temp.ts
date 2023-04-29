import { CommonSpecificCategory, Gender, RestroomFeature, RestroomType } from '@types';

export const TEMP_RESTROOMS: { gender: Gender; type: RestroomType }[] = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

export const TEMP_COMMON_FLOORS = [
  // { id: 'single_floor', tempEngShortName: 'N/A' },
  { id: 'floor_b2', tempEngShortName: 'B2' },
  { id: 'floor_b1', tempEngShortName: 'B1' },
  { id: 'floor_1', tempEngShortName: '1F' },
  { id: 'floor_2', tempEngShortName: '2F' },
  { id: 'floor_3', tempEngShortName: '3F' },
  { id: 'floor_4', tempEngShortName: '4F' },
];

export const TEMP_GENDERS: { code: Gender; icon: string }[] = [
  { code: 'male', icon: 'gender_male' },
  { code: 'female', icon: 'gender_female' },
  { code: 'unisex', icon: 'gender_unisex' },
];
export const TEMP_RESTROOM_TYPES: { code: RestroomType; icon: string }[] = [
  { code: 'shared', icon: 'temp_square' },
  { code: 'private', icon: 'temp_square' },
];
export const TEMP_RESTROOM_FEATURES: { code: RestroomFeature; icon: string }[] = [
  { code: 'standard', icon: 'toilet_standard' },
  { code: 'accessible', icon: 'toilet_accessible' },
];

export const TEMP_GENERAL_CATEGORIES = [
  {
    name: 'public',
    icon: 'temp_square',
    specificCategories: [
      { name: 'community_center' },
      { name: 'public_library' },
      { name: 'public_restroom' },
      // { name: 'other' },
    ],
  },
  {
    name: 'food_and_drink',
    icon: 'temp_square',
    specificCategories: [
      { name: 'bakery' },
      { name: 'food_court' },
      { name: 'food_hall' },
      { name: 'restaurant' },
      { name: 'coffee_shop' },
      { name: 'juice_shop' },
      { name: 'bar' },
      { name: 'pub' },
      // { name: 'other' },
    ],
  },
  {
    name: 'shopping',
    icon: 'temp_square',
    specificCategories: [
      { name: 'bookstore' },
      { name: 'candy_store' },
      { name: 'clothing_store' },
      { name: 'convenience_store' },
      { name: 'bodega' },
      { name: 'department_store' },
      { name: 'drugstore' },
      { name: 'electronics_store' },
      { name: 'grocery_store' },
      { name: 'home_decor_store' },
      { name: 'home_improvement_store' },
      { name: 'outdoor_retailer' },
      { name: 'shoe_store' },
      { name: 'shopping_mall' },
      { name: 'sporting_goods_store' },
      { name: 'toy_store' },
      // { name: 'other' },
    ],
  },
  {
    name: 'transportation',
    icon: 'temp_square',
    specificCategories: [
      { name: 'bus_terminal' },
      { name: 'parking_garage' },
      { name: 'subway_station' },
      { name: 'train_station' },
      // { name: 'other' },
    ],
  },
  {
    name: 'arts_and_entertainment',
    icon: 'temp_square',
    specificCategories: [
      { name: 'art_center' },
      { name: 'movie_theater' },
      { name: 'museum' },
      { name: 'theater' },
      // { name: 'other' },
    ],
  },
  {
    name: 'other',
    icon: 'temp_square',
    specificCategories: [
      { name: 'commercial_building' },
      { name: 'educational_building' },
      { name: 'hotel' },
      { name: 'landmark' },
      { name: 'marketplace' },
      // { name: 'other' },
    ],
  },
];

// * need generalCategory info as well
export const TEMP_COMMON_CATEGORIES: { generalCategory: string; specificCategory: CommonSpecificCategory }[] = [
  { generalCategory: 'food_and_drink', specificCategory: 'coffee_shop' },
  { generalCategory: 'food_and_drink', specificCategory: 'bar' },
  { generalCategory: 'food_and_drink', specificCategory: 'restaurant' },
  { generalCategory: 'food_and_drink', specificCategory: 'food_court' },
  { generalCategory: 'shopping', specificCategory: 'shopping_mall' },
  { generalCategory: 'shopping', specificCategory: 'department_store' },
  { generalCategory: 'shopping', specificCategory: 'grocery_store' },
  { generalCategory: 'shopping', specificCategory: 'bookstore' },
  { generalCategory: 'other', specificCategory: 'hotel' },
  { generalCategory: 'transportation', specificCategory: 'subway_station' },
];

export const TEMP_MENU_SCREEN_ITEMS = [
  { screenCode: 'submissions_review', icon: 'temp_square' },
  { screenCode: 'settings', icon: 'temp_square' },
  // { screenCode: 'open_image', icon: 'temp_square' },
];

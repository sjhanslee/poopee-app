import { CommonSpecificCategory, Gender, RestroomFeature, RestroomType } from '@types';

export const TEMP_RESTROOMS: { gender: Gender; type: RestroomType }[] = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

// todo: delete tempEngShortName, rename 'id' to floorCode
export const TEMP_COMMON_FLOORS = [
  // { id: 'single_floor', tempEngShortName: 'N/A' },
  // { id: 'floor_b2', tempEngShortName: 'B2' },
  { id: 'lower_level', tempEngShortName: 'LL' },
  { id: 'floor_1', tempEngShortName: '1F' },
  { id: 'floor_1m', tempEngShortName: '1M' },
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
      { name: 'public_restroom' }, // ⭐️ 6
      { name: 'public_atrium' },
      { name: 'public_building' },
      { name: 'public_library' },
      { name: 'community_center' },
    ],
  },
  {
    name: 'food_and_drink',
    icon: 'temp_square',
    specificCategories: [
      { name: 'coffee_shop' }, // ⭐️ 11
      { name: 'juice_bar' },
      { name: 'bakery' },
      { name: 'dessert_shop' }, // * includes ice_cream_shop, frozen_yogurt_shop
      { name: 'cafe' },
      { name: 'deli' },
      { name: 'fast_food' }, // ⭐️ 5
      { name: 'fast_casual' }, // ⭐️ 7 // * includes bagel_shop, deli (could be casual_dining), pizzeria
      { name: 'casual_dining' },
      /* The following could be either fast_casual or casual_dining:
      - cafe, mexican, italian, chinese, thai, korean */
      { name: 'fine_dining' },
      { name: 'food_court' }, // ⭐️ 9 // * includes food_hall
      { name: 'bar' }, // * for all types of drinking establishments (bar_or_pub, drinking_establishment, pub)
    ],
  },
  {
    name: 'shopping',
    icon: 'temp_square',
    specificCategories: [
      { name: 'department_store' }, // ⭐️ 31 places in database from 2018-2019
      { name: 'shopping_mall' },
      { name: 'discount_store' },
      { name: 'clothing_store' }, // * includes shoe_store

      { name: 'bookstore' }, // ⭐️ 8
      { name: 'electronics_store' },

      { name: 'convenience_store' }, // * used to include bodega
      { name: 'bodega' },
      { name: 'grocery_store' }, // ⭐️ 11 // * includes supermarket
      { name: 'drugstore' },

      { name: 'specialty_store' }, // * includes sporting_goods_store, outdoor_retailer, home_decor_store, home_improvement_store, candy_store, toy_store

      // home_and_garden, health_and_beauty, books_music_and_media, sports_and_fitness, toys_and_games
    ],
  },
  {
    name: 'transportation',
    icon: 'temp_square',
    specificCategories: [
      { name: 'airport' },
      { name: 'bus_terminal' },
      { name: 'parking_garage' },
      { name: 'subway_station' },
      { name: 'train_station' },
    ],
  },
  {
    name: 'arts_and_entertainment',
    icon: 'temp_square',
    specificCategories: [
      { name: 'art_center' },
      { name: 'gallery' },
      { name: 'museum' },
      { name: 'movie_theater' },
      { name: 'theater' },
    ],
  },
  // {
  //   name: 'services',
  //   icon: 'temp_square',
  //   specificCategories: [
  //     { name: 'bank' },
  //     { name: 'post_office' },
  //     { name: 'pharmacy' },
  //     { name: 'laundromat' },
  //     { name: 'hair_salon' },
  //     { name: 'beauty_salon' },
  //     { name: 'spa' },
  //   ],
  // },
  {
    name: 'other',
    icon: 'temp_square',
    specificCategories: [
      { name: 'commercial_building' },
      { name: 'educational_building' },
      { name: 'hotel' },
      { name: 'landmark' },
      { name: 'marketplace' },
    ],
  },
];

// * need generalCategory info as well
export const TEMP_COMMON_CATEGORIES: { generalCategory: string; specificCategory: CommonSpecificCategory }[] = [
  { generalCategory: 'food_and_drink', specificCategory: 'coffee_shop' },
  // { generalCategory: 'food_and_drink', specificCategory: 'juice_bar' },
  // { generalCategory: 'food_and_drink', specificCategory: 'bakery' },
  // { generalCategory: 'food_and_drink', specificCategory: 'dessert_shop' },
  { generalCategory: 'food_and_drink', specificCategory: 'cafe' },
  { generalCategory: 'food_and_drink', specificCategory: 'deli' },
  { generalCategory: 'food_and_drink', specificCategory: 'fast_food' },
  { generalCategory: 'food_and_drink', specificCategory: 'fast_casual' },
  { generalCategory: 'food_and_drink', specificCategory: 'food_court' },
  { generalCategory: 'shopping', specificCategory: 'shopping_mall' },
  { generalCategory: 'shopping', specificCategory: 'department_store' },
  { generalCategory: 'shopping', specificCategory: 'bookstore' },
  // { generalCategory: 'shopping', specificCategory: 'grocery_store' },
  // { generalCategory: 'transportation', specificCategory: 'subway_station' },
  // { generalCategory: 'other', specificCategory: 'hotel' },
  { generalCategory: 'food_and_drink', specificCategory: 'bar' },
];

export const TEMP_MENU_SCREEN_ITEMS = [
  { screenCode: 'admin', icon: 'fact_check' },
  { screenCode: 'contact_us', icon: 'megaphone' },
  // { screenCode: 'settings', icon: 'settings' },
  // { screenCode: 'open_image', icon: 'temp_square' },
];

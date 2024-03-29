// import { Schema } from 'mongoose';
// import { Readable } from 'stream';

import { CurrencyCode } from './country';

// export type GraphQLUploadImages = {
//   promise: Promise<{ mimetype: string; createReadStream: () => Readable }>;
// }[];

// export interface RestroomImageInfo {
//   floorCode: string;
//   type: string;
//   feature: string;
//   gender: string;
//   url: string;
// }

export interface CurrentTime {
  day: number | null;
  time: string | null;
}

export interface RestroomSuggestion {
  _id: string;
  placeId: string;
  locationId: string;
  restroom: { _id: string } & RestroomInput;
}

export interface PlaceInput {
  name: string;
  areaName: string | null;
  generalCategory: string;
  specificCategory: string | null;
  coordinates: Coordinates | null; // ! not sure if I should make another type for place requiring coords
  imageUrls: string[];
  // imageUrls: GraphQLUploadImages;
  // imageUrls?: string[];
  openingHours: OpeningHours;
  isFree: boolean | null;
  menu: Menu;
  items: ItemInput[];
  paymentOption: PaymentOption;
  accessMethods: AccessMethod[];
  // floors: FloorInput[];
}

export interface OpeningHours {
  days: DailyOpeningHours[];
  // createdAt
  // updatedAt
}

export interface DailyOpeningHours {
  dayNumber: DayNumber;
  timeRanges: TimeRanges;
}

export type TimeRanges = { openTime: string; closeTime: string }[] | null;

export type DayNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface PaymentOption {
  isCashOnly: boolean | null;
  requiresTax: boolean | null;
}

export type AccessMethod =
  | 'ask_for_key'
  | 'ask_for_passcode'
  | 'passcode_on_receipt'
  | 'ask_to_buzz_you_in'
  | 'ask_to_open_door';

export interface Region {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Menu {
  imageUrls: string[];
}

export interface ItemInput {
  name: string;
  price: number;
  currencyCode: CurrencyCode;
  // currencyCode: string;
  imageUrls: string[];
  // images: GraphQLUploadImages;
  // imageUrls?: string[];
}

export interface FloorInput {
  floorCode: string;
  order: number;
  locations: LocationInput[];
  floorMap?: {
    imageUrl: string;
  };
}

export interface LocationInput {
  description: string;
  imageUrls: string[];
  // images: GraphQLUploadImages;
  // imageUrls?: string[];
  restrooms: RestroomInput[];
  floorMapCoordinates?: { x: number; y: number };
}

export interface RestroomGenderAndFeature {
  gender: Gender;
  feature: RestroomFeature;
}

export type RestroomInput = PrivateRestroomInput | SharedRestroomInput;

export type Gender = 'male' | 'female' | 'unisex';
export type RestroomFeature = 'standard' | 'accessible';
export type RestroomType = 'private' | 'shared';

export type ReviewState = 'pending' | 'approved' | 'rejected';
export type PublishState = 'pending' | 'published' | 'unpublished';

export interface PrivateRestroomInput {
  gender: Gender;
  type: RestroomType;
  imageUrls: string[];
  // images: GraphQLUploadImages;
  // imageUrls?: string[];
  roomCount: number;
  toilet: PrivateToilet;
  // urinal?: PrivateUrinal;
  urinal: PrivateUrinal;
  sink: PrivateSink;
}

export interface PrivateToilet {
  hasStandardToilet: boolean;
  hasAccessibleToilet: boolean;
  // hasStandardToilet: boolean | null;
  // hasAccessibleToilet: boolean | null;
}

export interface PrivateUrinal {
  hasStandardUrinal: boolean;
  hasTroughUrinal: boolean;
  // hasStandardUrinal: boolean | null;
  // hasTroughUrinal: boolean | null;
}

export interface PrivateSink {
  hasFaucet: boolean;
}

export interface SharedRestroomInput {
  gender: Gender;
  type: RestroomType;
  imageUrls: string[];
  // images: GraphQLUploadImages;
  // imageUrls?: string[];
  toilet: SharedToilet;
  // urinal?: SharedUrinal;
  urinal: SharedUrinal;
  sink: SharedSink;
}

export interface SharedToilet {
  standardCount: number;
  accessibleCount: number;
  // standardCount: number | null;
  // accessibleCount: number | null;
}

export interface SharedUrinal {
  standardCount: number;
  hasTroughUrinal: boolean;
  // standardCount: number | null;
  // hasTroughUrinal: boolean | null;
}

export interface SharedSink {
  faucetCount: number;
}

// export interface IPlace {
//   name: string;
//   areaName: string | null;
//   generalCategory: string;
//   specificCategory: string | null;
//   coordinates: Coordinates;
//   imageUrls: string[];
//   items: IItem[];
//   floors: IFloor[];
//   reviewState?: 'pending' | 'reviewed';
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// export interface IItem {
//   name: string;
//   price: number;
//   currencyCode: string;
//   imageUrls: string[];
// }

// export interface IFloor {
//   floorCode: string;
//   order: number;
//   locations: ILocation[];
// }

// export interface ILocation {
//   description: string | null;
//   imageUrls: string[];
//   restrooms: IRestroom[];
// }

// export type IRestroom = IPrivateRestroom | ISharedRestroom;

// export interface IPrivateRestroom {
//   gender: Gender;
//   type: RestroomType;
//   imageUrls: string[];
//   roomCount: number;
//   toilet: PrivateToilet;
//   urinal?: PrivateUrinal;
// }

// export interface PrivateToilet {
//   hasStandardToilet: boolean | null;
//   hasAccessibleToilet: boolean | null;
// }

// export interface PrivateUrinal {
//   hasStandardUrinal: boolean | null;
//   hasTroughUrinal: boolean | null;
// }

// export interface ISharedRestroom {
//   gender: Gender;
//   type: RestroomType;
//   imageUrls: string[];
//   toilet: SharedToilet;
//   urinal?: SharedUrinal;
// }

// export interface SharedToilet {
//   standardCount: number | null;
//   accessibleCount: number | null;
// }

// export interface SharedUrinal {
//   standardCount: number | null;
//   hasTroughUrinal: boolean | null;
// }

// const pointSchema = new Schema({
//   type: {
//     type: String,
//     enum: ['Point'],
//     required: true,
//   },
//   coordinates: {
//     type: [Number],
//     required: true,
//   },
// });

// export const placeSchema = new Schema<IPlace>(
//   {
//     name: { type: String, required: true },
//     areaName: { type: String, default: null },
//     generalCategory: { type: String, required: true },
//     specificCategory: { type: String, default: null },
//     coordinates: {
//       type: pointSchema,
//       // NOTE: 2dsphere index is required to run geospatial queries
//       index: '2dsphere',
//       required: true,
//       get: (coordinates: { type: 'Point'; coordinates: [number, number] }): { longitude: number; latitude: number } => {
//         return {
//           longitude: coordinates.coordinates[0],
//           latitude: coordinates.coordinates[1],
//         };
//       },
//       set: (coordinatesInput: {
//         longitude: number;
//         latitude: number;
//       }): { type: 'Point'; coordinates: [number, number] } => {
//         return {
//           type: 'Point',
//           coordinates: [coordinatesInput.longitude, coordinatesInput.latitude],
//         };
//       },
//     },
//     imageUrls: [String],
//     items: [
//       {
//         name: String,
//         price: Number,
//         currencyCode: String,
//         imageUrls: [String],
//       },
//     ],
//     floors: [
//       {
//         floorCode: { type: String, required: true },
//         order: { type: Number, required: true },
//         locations: [
//           {
//             imageUrls: [String],
//             description: { type: String, required: true },
//             restrooms: [
//               {
//                 gender: {
//                   type: String,
//                   enum: ['male', 'female', 'unisex'],
//                   required: true,
//                 },
//                 type: {
//                   type: String,
//                   enum: ['shared', 'private'],
//                   required: true,
//                 },
//                 imageUrls: [String],
//                 roomCount: Number,
//                 toilet: {
//                   // shared
//                   standardCount: Number,
//                   accessibleCount: Number,
//                   // private
//                   hasStandardToilet: Boolean,
//                   hasAccessibleToilet: Boolean,
//                 },
//                 urinal: {
//                   hasTroughUrinal: Boolean,
//                   // shared
//                   standardCount: Number,
//                   // private
//                   hasStandardUrinal: Boolean,
//                 },
//               },
//             ],
//           },
//         ],
//       },
//     ],
//     createdAt: {
//       type: Date,
//       transform: (createdAt: Date) => {
//         return createdAt.toISOString();
//       },
//     },
//     updatedAt: {
//       type: Date,
//       transform: (updatedAt: Date) => {
//         return updatedAt.toISOString();
//       },
//     },
//     reviewState: { type: String, default: 'pending' },
//   },
//   {
//     timestamps: true,
//   },
// );

// export type CategoriesInput = { generalCategory: string[]; specificCategory: string[] }; // ! delete
export interface CategoriesInput {
  generalCategory: string;
  specificCategories: string[];
} // ! use when ready

export interface Category {
  name: string;
  icon: string;
  specificCategories: { name: string }[];
}
export type CommonSpecificCategory =
  | 'coffee_shop'
  | 'juice_bar'
  | 'bakery'
  | 'dessert_shop'
  | 'cafe'
  | 'deli'
  | 'fast_food'
  | 'fast_casual'
  | 'food_court'
  | 'bar'
  | 'department_store'
  | 'shopping_mall'
  | 'bookstore'
  | 'grocery_store'
  | 'subway_station'
  | 'hotel';

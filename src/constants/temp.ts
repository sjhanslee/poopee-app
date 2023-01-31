import { Gender, RestroomType } from '@types';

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
  { id: 'floor_b2', tempEngShortName: 'B2', order: 1 },
  { id: 'floor_b1', tempEngShortName: 'B1', order: 2 },
  { id: 'floor_1', tempEngShortName: '1F', order: 3 },
  { id: 'floor_2', tempEngShortName: '2F', order: 4 },
  { id: 'floor_3', tempEngShortName: '3F', order: 5 },
  { id: 'floor_4', tempEngShortName: '4F', order: 6 },
];

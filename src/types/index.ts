import { Gender } from './place';

export * from './country';
export * from './place';

export type OpenStatus = 'open' | 'closed' | 'opens_soon'; // 'closes_soon', 'temporarily_closed', 'permanently_closed'
export type Filters = {
  genders: Gender[];
  // openStatuses: OpenStatus[];
  // categories: string[]; // ! add categories type
  // minRating: number;
  // budget: [number, number];
  // maxDistance: number;
};

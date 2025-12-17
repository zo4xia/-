
export enum ViewType {
  INTRO = 'INTRO',
  HOME = 'HOME',
  ATTRACTIONS = 'ATTRACTIONS',
  PEOPLE = 'PEOPLE',
  MEDIA = 'MEDIA',
  CHECKIN = 'CHECKIN'
}

export interface Attraction {
  id: string;
  name: string;
  type: 'red' | 'nature';
  coords: { x: number; y: number };
  description: string;
  image: string;
  rating: number;
}

export interface Person {
  id: string;
  name: string;
  category: 'ancestor' | 'celebrity' | 'youth';
  title: string;
  description: string;
  image: string;
}

export interface CheckinItem {
  id: string;
  title: string;
  status: 'ongoing' | 'ended';
  reward: string;
  participants: number;
  image: string;
}

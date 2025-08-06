export interface Venue {
  id: string;
  name: string;
  description: string;
  category: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    city: string;
    distance: number; // in km
  };
  rating: number;
  priceLevel: number; // 1-4 scale
  estimatedCost: number;
  images: string[];
  features: string[];
  openingHours?: {
    [key: string]: string; // day -> hours
  };
  contact?: {
    phone?: string;
    website?: string;
    email?: string;
  };
  availability?: {
    bookable: boolean;
    slots?: TimeSlot[];
  };
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  capacity: number;
  available: number;
  price: number;
}

export interface RecommendationFilters {
  budget: [number, number];
  mood: string[];
  radius: number;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  category: string;
  date?: string;
  partySize?: number;
}

export interface AIRecommendation {
  venue: Venue;
  score: number;
  reasons: string[];
  matchedMoods: string[];
}

export interface BookingRequest {
  venueId: string;
  groupId: string;
  timeSlotId?: string;
  date: string;
  partySize: number;
  specialRequests?: string;
  contactInfo: {
    name: string;
    phone: string;
    email: string;
  };
}
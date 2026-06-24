export interface Movie {
  id: string;
  title: string;
  description: string;
  rating: string; // e.g. "UA", "A", "U"
  ratingScore: number; // e.g. 9.2
  votes: string; // e.g. "145K votes"
  duration: string; // e.g. "2h 45m"
  genre: string[];
  languages: string[];
  formats: string[]; // e.g. ["2D", "3D", "IMAX 3D", "4DX"]
  releaseDate: string;
  status: 'now-showing' | 'coming-soon';
  posterUrl: string;
  bannerUrl: string;
  cast: { name: string; role: string; imageUrl: string }[];
  director: string;
  trailerUrl: string; // placeholder text or actual video link
  popularity?: number;
}

export interface Cinema {
  id: string;
  name: string;
  distance: string;
  formats: string[];
  amenities: string[];
  rating: number;
  location: string;
}

export interface Showtime {
  id: string;
  cinemaId: string;
  movieId: string;
  time: string;
  format: string; // e.g. "IMAX 3D"
  price: number;
  availability: 'available' | 'filling-fast' | 'almost-full';
}

export interface Seat {
  id: string; // e.g. "A-5"
  row: string; // e.g. "A"
  number: number; // e.g. 5
  category: 'VIP' | 'Premium' | 'Regular';
  price: number;
  status: 'available' | 'selected' | 'booked';
}

export interface Snack {
  id: string;
  name: string;
  category: string; // Detailed category name for display, e.g. "popcorn", "nachos"
  type: 'snacks' | 'meals' | 'desserts' | 'beverages' | 'combos'; // Filter category
  isVeg: boolean;
  price: number;
  description: string;
  imageUrl: string;
  popularity?: number;
  salesCount?: number;
  isNew?: boolean;
}

export interface Offer {
  id: string;
  title: string;
  code: string;
  description: string;
  type: 'card' | 'wallet' | 'cashback' | 'membership' | 'upi' | 'combo' | 'festival' | 'first-time';
  discountValue: number;
  discountType: 'percentage' | 'fixed';
  minAmount: number;
  imageUrl: string;
  eligibility?: string;
  expiryDate?: string;
}

export interface Event {
  id: string;
  title: string;
  category: 'concert' | 'sports' | 'comedy' | 'play';
  date: string;
  venue: string;
  price: number;
  imageUrl: string;
  rating: string;
}

export interface BookingState {
  selectedCity: string;
  selectedMovie: Movie | null;
  selectedCinema: Cinema | null;
  selectedShowtime: Showtime | null;
  selectedSeats: Seat[];
  selectedSnacks: { snack: Snack; quantity: number }[];
  appliedOffer: Offer | null;
}

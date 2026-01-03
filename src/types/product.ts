export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'valentine' | 'hamper' | 'mens' | 'roses' | 'chocolate' | 'jewelry' | 'teddy' | 'clothing' | string;
  description: string;
  featured?: boolean;
  has3D?: boolean;
  hasVR?: boolean;
  // Optional external link (e.g., original Meesho link)
  externalLink?: string;
  // Optional affiliate/display link (e.g., replace domain with ajtofhacollections.com)
  affiliateLink?: string;

  /* New metadata fields for richer filtering and displays */
  gender?: 'boys' | 'girls' | 'men' | 'women' | 'unisex' | string;
  color?: string;
  fabric?: string;
  sizes?: string[]; // e.g., ['S','M','L'] or ['2-3','4-5'] for kids
  rating?: number; // average rating (0-5)
  reviewsCount?: number;
  discount?: number; // percentage
  isCombo?: boolean;
  isMeeshoGold?: boolean;
  isMeeshoMall?: boolean;
  fit?: string; // e.g., 'Regular', 'Slim', 'Oversized'
  printType?: string; // e.g., 'Graphic', 'Plain'
  bottomPatternType?: string; // optional extra attribute
  surfaceStyling?: string; // e.g., 'Embroidered', 'Printed'
  freeDelivery?: boolean;
  supplier?: string;
  offerEndsAt?: string | Date; // ISO timestamp or Date
}

export interface CartItem extends Product {
  quantity: number;
}

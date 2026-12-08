export interface ClientReview {
  id: string;
  name: string;
  locality: string;
  service: string;
  rating: number;
  comment: string;
  photos?: string[];
  createdAt: string;
  verified: boolean;
}

/**
 * Approved real customer reviews displayed publicly and included in Google
 * AggregateRating / Review JSON-LD structured data.
 * Never add invented or placeholder reviews here.
 */
export const VERIFIED_REVIEWS: ClientReview[] = [];

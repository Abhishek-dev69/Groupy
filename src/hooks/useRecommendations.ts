import { useQuery } from '@tanstack/react-query';
import { RecommendationFilters, AIRecommendation } from '../models/recommendation';
import { aiRecommendationService } from '../api/recommendations';

export function useRecommendations(filters: RecommendationFilters) {
  return useQuery({
    queryKey: ['recommendations', filters],
    queryFn: () => aiRecommendationService.getRecommendations(filters),
    enabled: !!filters.location || filters.category !== 'all',
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
}

export function useVenueDetails(venueId: string) {
  return useQuery({
    queryKey: ['venue', venueId],
    queryFn: () => aiRecommendationService.getVenueDetails(venueId),
    enabled: !!venueId,
  });
}

export function useSimilarVenues(venueId: string) {
  return useQuery({
    queryKey: ['similar-venues', venueId],
    queryFn: () => aiRecommendationService.getSimilarVenues(venueId),
    enabled: !!venueId,
  });
}
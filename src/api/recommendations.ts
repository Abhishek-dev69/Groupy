import { ApiResponse, apiClient } from './client';
import { RecommendationFilters, Venue, AIRecommendation } from '../models/recommendation';

export const aiRecommendationService = {
  async getRecommendations(filters: RecommendationFilters): Promise<Venue[]> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<ApiResponse<AIRecommendation[]>>('/recommendations', filters);
    return response.data.data.map(rec => rec.venue);
  },

  async getVenueDetails(venueId: string): Promise<Venue> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Venue>>(`/venues/${venueId}`);
    return response.data.data;
  },

  async getSimilarVenues(venueId: string): Promise<Venue[]> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Venue[]>>(`/venues/${venueId}/similar`);
    return response.data.data;
  },
};
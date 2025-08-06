import React, { useState } from 'react';
import { MapPin, DollarSign, Clock, Star, Filter } from 'lucide-react';
import { useRecommendations } from '../hooks/useRecommendations';
import { RecommendationFilters } from '../models/recommendation';
import VenueList from '../components/discover/VenueList';
import FilterPanel from '../components/discover/FilterPanel';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const DiscoverPage: React.FC = () => {
  const [filters, setFilters] = useState<RecommendationFilters>({
    budget: [0, 100],
    mood: [],
    radius: 10,
    location: null,
    category: 'all',
  });
  const [showFilters, setShowFilters] = useState(false);

  const {
    recommendations,
    isLoading,
    error,
    refetch
  } = useRecommendations(filters);

  const handleFiltersChange = (newFilters: RecommendationFilters) => {
    setFilters(newFilters);
  };

  const handleBookVenue = (venueId: string) => {
    // TODO: Implement booking logic
    console.log('Booking venue:', venueId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Discover</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Find perfect venues and activities for your group
          </p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-2"
        >
          <Filter className="h-5 w-5" />
          <span>Filters</span>
        </button>
      </div>

      <div className="flex space-x-6">
        {showFilters && (
          <div className="w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onChange={handleFiltersChange}
              onApply={() => refetch()}
            />
          </div>
        )}

        <div className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-500 dark:text-red-400 mb-4">
                <MapPin className="mx-auto h-12 w-12" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Failed to load recommendations
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Please try again later or adjust your filters.
              </p>
              <button
                onClick={() => refetch()}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : (
            <VenueList
              venues={recommendations}
              onBook={handleBookVenue}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscoverPage;
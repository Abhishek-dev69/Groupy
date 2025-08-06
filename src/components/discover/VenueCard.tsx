import React from 'react';
import { MapPin, Star, DollarSign, Clock } from 'lucide-react';
import { Venue } from '../../models/recommendation';

interface VenueCardProps {
  venue: Venue;
  onBook: () => void;
}

const VenueCard: React.FC<VenueCardProps> = ({ venue, onBook }) => {
  const priceLevel = '$'.repeat(venue.priceLevel);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
      {venue.images.length > 0 && (
        <img
          src={venue.images[0]}
          alt={venue.name}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
            {venue.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium">{venue.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
          {venue.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{venue.location.address}</span>
            <span className="ml-auto">{venue.location.distance.toFixed(1)} km</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <DollarSign className="h-4 w-4 mr-1" />
              <span>{priceLevel}</span>
              <span className="ml-2">${venue.estimatedCost}</span>
            </div>
            
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-xs">
              {venue.category}
            </span>
          </div>
        </div>

        {venue.features.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {venue.features.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                >
                  {feature}
                </span>
              ))}
              {venue.features.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                  +{venue.features.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        <button
          onClick={onBook}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default VenueCard;
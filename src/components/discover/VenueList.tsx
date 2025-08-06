import React from 'react';
import { Venue } from '../../models/recommendation';
import VenueCard from './VenueCard';

interface VenueListProps {
  venues: Venue[];
  onBook: (venueId: string) => void;
}

const VenueList: React.FC<VenueListProps> = ({ venues, onBook }) => {
  if (venues.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">
          No venues found matching your criteria. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {venues.map((venue) => (
        <VenueCard
          key={venue.id}
          venue={venue}
          onBook={() => onBook(venue.id)}
        />
      ))}
    </div>
  );
};

export default VenueList;
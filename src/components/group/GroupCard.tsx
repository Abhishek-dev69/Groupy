import React from 'react';
import { Users, MapPin, DollarSign, Calendar } from 'lucide-react';
import { Group } from '../../models/group';
import { useNavigate } from 'react-router-dom';

interface GroupCardProps {
  group: Group;
  onSelect: () => void;
}

const GroupCard: React.FC<GroupCardProps> = ({ group, onSelect }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    onSelect();
    navigate(`/groups/${group.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {group.name}
          </h3>
          {group.description && (
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
              {group.description}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
          <Users className="h-4 w-4 mr-2" />
          <span>{group.memberCount} members</span>
        </div>

        {group.budget && (
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <DollarSign className="h-4 w-4 mr-2" />
            <span>${group.budget.min} - ${group.budget.max}</span>
          </div>
        )}

        {group.location && (
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{group.location.city}</span>
          </div>
        )}

        <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
          <Calendar className="h-4 w-4 mr-2" />
          <span>Created {new Date(group.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {group.moodTags && group.moodTags.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            {group.moodTags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {group.moodTags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                +{group.moodTags.length - 3}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {group.activePolls || 0} active polls
          </span>
          <span className={`px-2 py-1 text-xs rounded-full ${
            group.status === 'active'
              ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}>
            {group.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GroupCard;
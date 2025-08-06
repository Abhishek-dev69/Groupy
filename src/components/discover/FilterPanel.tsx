import React from 'react';
import { RecommendationFilters } from '../../models/recommendation';
import { MapPin, DollarSign, Tag } from 'lucide-react';

interface FilterPanelProps {
  filters: RecommendationFilters;
  onChange: (filters: RecommendationFilters) => void;
  onApply: () => void;
}

const CATEGORIES = [
  'all',
  'restaurant',
  'bar',
  'entertainment',
  'outdoor',
  'culture',
  'nightlife',
  'activity',
];

const MOOD_OPTIONS = [
  'Adventure',
  'Relaxing',
  'Social',
  'Cultural',
  'Outdoor',
  'Indoor',
  'Foodie',
  'Nightlife',
  'Family-friendly',
];

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onChange, onApply }) => {
  const handleMoodToggle = (mood: string) => {
    const newMoods = filters.mood.includes(mood)
      ? filters.mood.filter(m => m !== mood)
      : [...filters.mood, mood];
    
    onChange({ ...filters, mood: newMoods });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h3>

      {/* Budget Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          <DollarSign className="inline h-4 w-4 mr-1" />
          Budget Range
        </label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="200"
            value={filters.budget[1]}
            onChange={(e) => onChange({
              ...filters,
              budget: [filters.budget[0], parseInt(e.target.value)]
            })}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>${filters.budget[0]}</span>
            <span>${filters.budget[1]}</span>
          </div>
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          {CATEGORIES.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Radius */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          <MapPin className="inline h-4 w-4 mr-1" />
          Search Radius
        </label>
        <input
          type="range"
          min="1"
          max="50"
          value={filters.radius}
          onChange={(e) => onChange({ ...filters, radius: parseInt(e.target.value) })}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
          <span>1 km</span>
          <span>{filters.radius} km</span>
          <span>50 km</span>
        </div>
      </div>

      {/* Mood Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          <Tag className="inline h-4 w-4 mr-1" />
          Mood
        </label>
        <div className="grid grid-cols-2 gap-2">
          {MOOD_OPTIONS.map(mood => (
            <button
              key={mood}
              type="button"
              onClick={() => handleMoodToggle(mood)}
              className={`px-3 py-2 text-sm rounded-lg transition-colors text-left ${
                filters.mood.includes(mood)
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 border border-blue-300 dark:border-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onApply}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default FilterPanel;
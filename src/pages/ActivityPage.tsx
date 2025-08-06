import React from 'react';
import { Activity, Calendar, Clock, MapPin } from 'lucide-react';

const ActivityPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Activity</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">
          Stay updated with your group activities and notifications
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center py-12">
          <Activity className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No recent activity</h3>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Activity from your groups will appear here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;
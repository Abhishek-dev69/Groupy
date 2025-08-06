import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Users, MessageCircle, Vote, Settings } from 'lucide-react';

const GroupDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'decisions' | 'chat' | 'members' | 'settings'>('decisions');

  const tabs = [
    { key: 'decisions', label: 'Decisions', icon: Vote },
    { key: 'chat', label: 'Chat', icon: MessageCircle },
    { key: 'members', label: 'Members', icon: Users },
    { key: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === key
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'decisions' && (
            <div className="text-center py-12">
              <Vote className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No active polls</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Create a poll to start making group decisions.
              </p>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="text-center py-12">
              <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">Chat coming soon</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Real-time chat functionality will be available soon.
              </p>
            </div>
          )}

          {activeTab === 'members' && (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">Members</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Member management features coming soon.
              </p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="text-center py-12">
              <Settings className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">Settings</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Group settings will be available soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupDetailPage;
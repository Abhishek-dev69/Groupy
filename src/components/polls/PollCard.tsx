import React, { useState } from 'react';
import { Clock, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { Poll, PollOption } from '../../models/poll';
import { useDecision } from '../../hooks/useDecision';
import { formatDistanceToNow } from 'date-fns';

interface PollCardProps {
  poll: Poll;
  onVote: (pollId: string, optionId: string) => void;
  userVote?: string;
}

const PollCard: React.FC<PollCardProps> = ({ poll, onVote, userVote }) => {
  const [isVoting, setIsVoting] = useState(false);
  const { handleTieBreaker } = useDecision();

  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
  const hasVoted = !!userVote;
  const isExpired = poll.expiresAt && new Date(poll.expiresAt) < new Date();
  const isTie = poll.status === 'tied';

  const handleVote = async (optionId: string) => {
    if (hasVoted || isExpired || isVoting) return;

    setIsVoting(true);
    try {
      await onVote(poll.id, optionId);
    } catch (error) {
      console.error('Voting failed:', error);
    } finally {
      setIsVoting(false);
    }
  };

  const handleTieBreakerClick = () => {
    handleTieBreaker(poll.id);
  };

  const getVotePercentage = (votes: number) => {
    return totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {poll.question}
          </h3>
          {poll.description && (
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
              {poll.description}
            </p>
          )}
        </div>
        <div className={`px-2 py-1 text-xs rounded-full ${
          poll.status === 'active'
            ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200'
            : poll.status === 'completed'
            ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200'
            : poll.status === 'tied'
            ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
        }`}>
          {poll.status}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        {poll.options.map((option) => {
          const percentage = getVotePercentage(option.votes);
          const isSelected = userVote === option.id;
          const isWinning = option.votes > 0 && option.votes === Math.max(...poll.options.map(o => o.votes));

          return (
            <div
              key={option.id}
              className={`relative border rounded-lg p-4 transition-all cursor-pointer ${
                hasVoted || isExpired
                  ? 'cursor-default'
                  : 'hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              } ${
                isSelected
                  ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-600'
              }`}
              onClick={() => handleVote(option.id)}
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-3">
                  {isSelected && (
                    <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  )}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {option.text}
                  </span>
                  {isWinning && totalVotes > 0 && (
                    <span className="text-green-600 dark:text-green-400 text-sm">
                      Leading
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <span>{option.votes} votes</span>
                  {hasVoted && <span>({percentage.toFixed(1)}%)</span>}
                </div>
              </div>

              {hasVoted && (
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-blue-200 dark:bg-blue-800/50 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isTie && (
        <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <div>
              <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                It's a tie!
              </p>
              <p className="text-xs text-yellow-700 dark:text-yellow-300">
                Use our AI tie-breaker to make a decision
              </p>
            </div>
          </div>
          <button
            onClick={handleTieBreakerClick}
            className="mt-2 text-xs bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-md transition-colors"
          >
            Break Tie
          </button>
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{totalVotes} votes</span>
          </div>
          {poll.expiresAt && (
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>
                {isExpired
                  ? 'Expired'
                  : `Expires ${formatDistanceToNow(new Date(poll.expiresAt), { addSuffix: true })}`
                }
              </span>
            </div>
          )}
        </div>
        <span className="text-xs">
          Created by {poll.createdBy.name}
        </span>
      </div>

      {isVoting && (
        <div className="absolute inset-0 bg-white/50 dark:bg-gray-800/50 rounded-lg flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
};

export default PollCard;
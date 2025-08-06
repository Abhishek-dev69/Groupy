import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { decisionService } from '../api/decisions';
import { TieBreakerResult } from '../models/poll';
import { toast } from 'react-toastify';

export function useDecision() {
  const [isProcessingTieBreaker, setIsProcessingTieBreaker] = useState(false);
  const queryClient = useQueryClient();

  const voteMutation = useMutation({
    mutationFn: ({ pollId, optionId }: { pollId: string; optionId: string }) =>
      decisionService.vote(pollId, optionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['polls'] });
      toast.success('Vote recorded!');
    },
    onError: () => {
      toast.error('Failed to record vote.');
    },
  });

  const tieBreakerMutation = useMutation({
    mutationFn: decisionService.requestTieBreaker,
    onSuccess: (result: TieBreakerResult) => {
      queryClient.invalidateQueries({ queryKey: ['polls'] });
      toast.success(`AI selected: ${result.selectedOptionId}. ${result.reason}`);
    },
    onError: () => {
      toast.error('Tie-breaker failed. Please try again.');
    },
  });

  const vote = async (pollId: string, optionId: string) => {
    await voteMutation.mutateAsync({ pollId, optionId });
  };

  const handleTieBreaker = async (pollId: string) => {
    setIsProcessingTieBreaker(true);
    try {
      await tieBreakerMutation.mutateAsync(pollId);
    } finally {
      setIsProcessingTieBreaker(false);
    }
  };

  return {
    vote,
    handleTieBreaker,
    isVoting: voteMutation.isPending,
    isProcessingTieBreaker,
  };
}
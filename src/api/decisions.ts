import { ApiResponse, apiClient } from './client';
import { Poll, Vote, TieBreakerResult, CreatePollData } from '../models/poll';

export const decisionService = {
  async getGroupPolls(groupId: string): Promise<Poll[]> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Poll[]>>(`/groups/${groupId}/polls`);
    return response.data.data;
  },

  async createPoll(pollData: CreatePollData): Promise<Poll> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<ApiResponse<Poll>>('/polls', pollData);
    return response.data.data;
  },

  async vote(pollId: string, optionId: string): Promise<Vote> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<ApiResponse<Vote>>(`/polls/${pollId}/vote`, {
      optionId,
    });
    return response.data.data;
  },

  async requestTieBreaker(pollId: string): Promise<TieBreakerResult> {
    // TODO: Replace with actual API call - integrate with AI service
    const response = await apiClient.post<ApiResponse<TieBreakerResult>>(`/polls/${pollId}/tie-breaker`);
    return response.data.data;
  },

  async getPollResults(pollId: string): Promise<Poll> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Poll>>(`/polls/${pollId}`);
    return response.data.data;
  },

  async deletePoll(pollId: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.delete(`/polls/${pollId}`);
  },
};
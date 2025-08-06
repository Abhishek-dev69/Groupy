import { ApiResponse, apiClient } from './client';
import { Group, CreateGroupData, UpdateGroupData } from '../models/group';

export const groupService = {
  async getUserGroups(): Promise<Group[]> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Group[]>>('/groups');
    return response.data.data;
  },

  async getGroupById(groupId: string): Promise<Group> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<Group>>(`/groups/${groupId}`);
    return response.data.data;
  },

  async createGroup(groupData: CreateGroupData): Promise<Group> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<ApiResponse<Group>>('/groups', groupData);
    return response.data.data;
  },

  async updateGroup(groupId: string, updates: Partial<Group>): Promise<Group> {
    // TODO: Replace with actual API call
    const response = await apiClient.patch<ApiResponse<Group>>(`/groups/${groupId}`, updates);
    return response.data.data;
  },

  async deleteGroup(groupId: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.delete(`/groups/${groupId}`);
  },

  async joinGroup(groupId: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.post(`/groups/${groupId}/join`);
  },

  async leaveGroup(groupId: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.post(`/groups/${groupId}/leave`);
  },

  async inviteToGroup(groupId: string, email: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.post(`/groups/${groupId}/invite`, { email });
  },

  async removeFromGroup(groupId: string, userId: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.delete(`/groups/${groupId}/members/${userId}`);
  },

  async updateMemberRole(groupId: string, userId: string, role: 'admin' | 'member'): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.patch(`/groups/${groupId}/members/${userId}`, { role });
  },
};
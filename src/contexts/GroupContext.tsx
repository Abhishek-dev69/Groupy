import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Group, CreateGroupData } from '../models/group';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { groupService } from '../api/groups';
import { toast } from 'react-toastify';

interface GroupContextType {
  currentGroup: Group | null;
  groups: Group[];
  isLoadingGroups: boolean;
  setCurrentGroup: (group: Group | null) => void;
  createGroup: (groupData: CreateGroupData) => Promise<void>;
  joinGroup: (groupId: string) => Promise<void>;
  leaveGroup: (groupId: string) => Promise<void>;
  updateGroup: (groupId: string, updates: Partial<Group>) => Promise<void>;
}

const GroupContext = createContext<GroupContextType | undefined>(undefined);

interface GroupProviderProps {
  children: ReactNode;
}

export const GroupProvider: React.FC<GroupProviderProps> = ({ children }) => {
  const [currentGroup, setCurrentGroup] = useState<Group | null>(null);
  const queryClient = useQueryClient();

  // Fetch user's groups
  const { data: groups = [], isLoading: isLoadingGroups } = useQuery({
    queryKey: ['groups'],
    queryFn: groupService.getUserGroups,
  });

  // Create group mutation
  const createGroupMutation = useMutation({
    mutationFn: groupService.createGroup,
    onSuccess: (newGroup) => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      setCurrentGroup(newGroup);
      toast.success('Group created successfully!');
    },
    onError: () => {
      toast.error('Failed to create group.');
    },
  });

  // Join group mutation
  const joinGroupMutation = useMutation({
    mutationFn: groupService.joinGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      toast.success('Joined group successfully!');
    },
    onError: () => {
      toast.error('Failed to join group.');
    },
  });

  // Leave group mutation
  const leaveGroupMutation = useMutation({
    mutationFn: groupService.leaveGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      setCurrentGroup(null);
      toast.success('Left group successfully.');
    },
    onError: () => {
      toast.error('Failed to leave group.');
    },
  });

  // Update group mutation
  const updateGroupMutation = useMutation({
    mutationFn: ({ groupId, updates }: { groupId: string; updates: Partial<Group> }) =>
      groupService.updateGroup(groupId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      toast.success('Group updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update group.');
    },
  });

  const createGroup = async (groupData: CreateGroupData) => {
    await createGroupMutation.mutateAsync(groupData);
  };

  const joinGroup = async (groupId: string) => {
    await joinGroupMutation.mutateAsync(groupId);
  };

  const leaveGroup = async (groupId: string) => {
    await leaveGroupMutation.mutateAsync(groupId);
  };

  const updateGroup = async (groupId: string, updates: Partial<Group>) => {
    await updateGroupMutation.mutateAsync({ groupId, updates });
  };

  const value: GroupContextType = {
    currentGroup,
    groups,
    isLoadingGroups,
    setCurrentGroup,
    createGroup,
    joinGroup,
    leaveGroup,
    updateGroup,
  };

  return (
    <GroupContext.Provider value={value}>
      {children}
    </GroupContext.Provider>
  );
};

export const useGroup = (): GroupContextType => {
  const context = useContext(GroupContext);
  if (context === undefined) {
    throw new Error('useGroup must be used within a GroupProvider');
  }
  return context;
};
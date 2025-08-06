export interface Group {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  members: GroupMember[];
  memberCount: number;
  budget?: {
    min: number;
    max: number;
  };
  moodTags: string[];
  radius: number;
  location?: Location;
  status: 'active' | 'inactive' | 'archived';
  activePolls?: number;
  createdAt: string;
  updatedAt: string;
}

export interface GroupMember {
  id: string;
  userId: string;
  name: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'member';
  joinedAt: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  country?: string;
}

export interface CreateGroupData {
  name: string;
  description?: string;
  budget: {
    min: number;
    max: number;
  };
  moodTags: string[];
  radius: number;
  location?: Location | null;
}

export interface UpdateGroupData {
  name?: string;
  description?: string;
  budget?: {
    min: number;
    max: number;
  };
  moodTags?: string[];
  radius?: number;
  location?: Location;
  status?: 'active' | 'inactive' | 'archived';
}
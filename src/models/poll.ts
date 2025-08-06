export interface Poll {
  id: string;
  groupId: string;
  question: string;
  description?: string;
  options: PollOption[];
  status: 'active' | 'completed' | 'expired' | 'tied';
  createdBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  voters?: string[]; // User IDs who voted for this option
}

export interface CreatePollData {
  groupId: string;
  question: string;
  description?: string;
  options: string[];
  expiresAt?: string;
}

export interface Vote {
  id: string;
  pollId: string;
  optionId: string;
  userId: string;
  createdAt: string;
}

export interface TieBreakerResult {
  pollId: string;
  selectedOptionId: string;
  reason: string;
  confidence: number;
}
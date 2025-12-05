export type TaskStatus = 'todo' | 'in_progress' | 'live' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  favoriteSport?: string;
  provider: 'local' | 'google';
}

export interface TaskRecord {
  _id?: string;
  offlineId?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
  isOffline?: boolean;
}



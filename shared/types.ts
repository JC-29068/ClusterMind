export interface User {
  id: string;
  email: string;
  name: string;
}

export interface BehaviorEvent {
  id: string;
  userId: string;
  timestamp: string;
  locationType: string;
  appCategory: string;
  activityState: string;
  sessionDuration: number;
  mood?: string;
}

export interface Cluster {
  id: string;
  userId: string;
  name: string;
  frequency: string;
  avgDuration: string;
  timeRange: string;
  description: string;
  color: string;
  traits: string[];
}

export interface Insight {
  id: string;
  userId: string;
  type: 'daily' | 'weekly' | 'pattern' | 'alert';
  title: string;
  description: string;
  details: string;
  color: string;
}

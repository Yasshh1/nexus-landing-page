export interface Project {
  id: string;
  name: string;
  category: string;
  status: 'on-track' | 'at-risk' | 'completed';
  progress: number; // 0 to 100
  dueDate: string;
  owner: {
    name: string;
    avatarUrl: string;
  };
  metrics: {
    velocity: string;
    blockers: number;
  };
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  timeAgo: string;
  category: 'commit' | 'metric' | 'issue' | 'decision';
  statusColor?: string;
}

export interface AISignal {
  id: string;
  type: 'risk' | 'opportunity' | 'bottleneck' | 'summary';
  title: string;
  sourceData: string;
  recommendation: string;
  impact: 'High' | 'Medium' | 'Low';
  confidence: number;
  timestamp: string;
}

export interface FeatureItem {
  iconName: string;
  title: string;
  description: string;
  tag: string;
}

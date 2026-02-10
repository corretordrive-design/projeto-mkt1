
export type TaskStatus = 'todo' | 'in-progress' | 'in-review' | 'done' | 'late';

export interface Member {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  date: string;
  type: 'image' | 'pdf' | 'doc';
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: string;
  dueDate: string;
  startDate?: string;
  assignees: string[]; // IDs of members
  attachments: Attachment[];
  comments: Comment[];
  justification?: string;
  isUrgent?: boolean;
}

export interface Column {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}

export interface AnalyticsKPI {
  label: string;
  value: string;
  trend: string;
  trendValue: string;
  icon: string;
}

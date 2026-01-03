
export type Priority = 'High' | 'Medium' | 'Low';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  totalTasks: number;
  completedTasks: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  dueDate: string;
  timeRange?: string;
  isCompleted: boolean;
}

export type ViewType = 'Home' | 'Categories' | 'Stats' | 'Settings' | 'Schedule';

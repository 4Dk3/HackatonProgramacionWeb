export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  dueDate: string; // ISO date
  createdAt: string; // ISO date
  completed: boolean;
  version: number;
}

export interface User {
  id: string;
  name: string;
  surnames: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  userId?: string;
}

export interface Column {
  id: string;
  name: string;
  tasks: Task[];
}

export interface Board {
  id: string;
  name: string;
  backgroundImage: string;
  columns: Column[];
}

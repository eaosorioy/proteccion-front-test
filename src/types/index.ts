export interface Task {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface TaskFormData {
  title: string;
  description: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}
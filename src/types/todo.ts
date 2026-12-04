export interface TodoItem {
  id: number;
  description: string;
  completed: boolean;
  created_at: number;
}

export interface CreateTodoRequest {
  description: string;
}

export interface UpdateTodoRequest {
  completed: boolean;
}

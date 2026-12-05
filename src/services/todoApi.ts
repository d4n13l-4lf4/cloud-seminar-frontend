const BASE_URL = import.meta.env.TODO_API_URL;

import type {
  TodoItem,
  CreateTodoRequest,
  UpdateTodoRequest,
} from '../types/todo';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText);
    throw new Error(errorText || `HTTP ${response.status}`);
  }
  console.log(response.statusText, response.status);
  if (response.status === 204) return ({} as unknown as T);
  return response.json();
}

export async function fetchTodos(): Promise<TodoItem[]> {
  const response = await fetch(`${BASE_URL}/todos`);
  return handleResponse<TodoItem[]>(response);
}

export async function createTodo(request: CreateTodoRequest): Promise<TodoItem> {
  const response = await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  return handleResponse<TodoItem>(response);
}

export async function markTodoCompleted(
  id: number,
  request: UpdateTodoRequest,
): Promise<TodoItem> {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  return handleResponse<TodoItem>(response);
}

export async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
}

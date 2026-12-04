import { useState, useEffect } from 'react';
import type { TodoItem } from '../../types/todo';
import { fetchTodos, createTodo, markTodoCompleted, deleteTodo } from '../../services/todoApi';
import { TodoItem as TodoItemComponent } from './TodoItem';
import { CreateTodoModal } from './CreateTodoModal';
import { Toast } from './Toast';

export function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });

  const showError = (error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    setToast({ message: `An error occurred: ${message}`, visible: true });
  };

  useEffect(() => {
    let cancelled = false;

    fetchTodos()
      .then((data) => {
        if (!cancelled) {
          setTodos(data);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          showError(error);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreate = async (description: string) => {
    try {
      const newTodo = await createTodo({ description });
      setTodos((prev) => [newTodo, ...prev]);
      setModalVisible(false);
    } catch (error) {
      showError(error);
    }
  };

  const handleToggle = async (id: number, completed: boolean) => {
    try {
      const updated = await markTodoCompleted(id, { completed });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      showError(error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      showError(error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '16px', color: '#08060d' }}>TODO List</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button
          onClick={() => setModalVisible(true)}
          style={{
            background: '#aa3bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            padding: '8px 16px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Create TODO
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#6b6375' }}>Loading...</p>
      ) : todos.length === 0 ? (
        <p style={{ color: '#6b6375' }}>No TODO items yet. Create one to get started.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map((item) => (
            <li key={item.id}>
              <TodoItemComponent
                item={item}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            </li>
          ))}
        </ul>
      )}

      <CreateTodoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleCreate}
      />

      <Toast
        message={toast.message}
        visible={toast.visible}
        onDismiss={() => setToast({ message: '', visible: false })}
      />
    </div>
  );
}

import type { TodoItem } from '../../types/todo';

interface TodoItemProps {
  item: TodoItem;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', borderBottom: '1px solid #e5e4e7' }}>
      <span style={{ fontWeight: '500', color: '#6b6375' }}>#{item.id}</span>
      <span style={{ flex: 1, color: '#08060d' }}>{item.description}</span>
      <span style={{ fontSize: '12px', color: item.completed ? '#16a34a' : '#dc2626' }}>
        {item.completed ? 'Solved' : 'Open'}
      </span>
      <span style={{ fontSize: '12px', color: '#6b6375', fontFamily: 'monospace' }}>
        {new Date(item.created_at * 1000).toLocaleString()}
      </span>
      <button
        onClick={() => onToggle(item.id, !item.completed)}
        disabled={item.completed}
        style={{
          background: 'transparent',
          border: '1px solid #e5e4e7',
          borderRadius: '4px',
          padding: '4px 8px',
          cursor: item.completed ? 'not-allowed' : 'pointer',
          color: item.completed ? '#9ca3af' : '#08060d',
        }}
      >
        Mark completed
      </button>
      <button
        onClick={() => onDelete(item.id)}
        style={{
          background: 'transparent',
          border: '1px solid #e5e4e7',
          borderRadius: '4px',
          padding: '4px 8px',
          cursor: 'pointer',
          color: '#dc2626',
          marginLeft: '8px',
        }}
      >
        Delete
      </button>
    </div>
  );
}

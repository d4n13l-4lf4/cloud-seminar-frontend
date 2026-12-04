import { useState } from 'react';

interface CreateTodoModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (description: string) => void;
}

export function CreateTodoModal({ visible, onClose, onSave }: CreateTodoModalProps) {
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isValid =
    description.trim().length > 0 &&
    description.split('').every((c) => c.charCodeAt(0) >= 0 && c.charCodeAt(0) <= 127) &&
    description.length <= 500;

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '8px',
          minWidth: '320px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        }}
      >
        <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#08060d' }}>Create TODO</h2>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#6b6375' }}>
          Description
        </label>
        <input
          type="text"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setError(null);
          }}
          placeholder="Enter todo description (ASCII only, max 500 chars)"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #e5e4e7',
            borderRadius: '4px',
            fontSize: '14px',
            marginBottom: '16px',
            boxSizing: 'border-box',
          }}
        />
        {error && (
          <div style={{ color: '#dc2626', fontSize: '12px', marginBottom: '12px' }}>{error}</div>
        )}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #e5e4e7',
              borderRadius: '4px',
              padding: '8px 16px',
              cursor: 'pointer',
              color: '#08060d',
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (!description.trim()) {
                setError('Description is required.');
                return;
              }
              if (
                !description.split('').every(
                  (c) => c.charCodeAt(0) >= 0 && c.charCodeAt(0) <= 127,
                )
              ) {
                setError('Only ASCII characters are allowed.');
                return;
              }
              if (description.length > 500) {
                setError('Description must be 500 characters or fewer.');
                return;
              }
              onSave(description);
            }}
            disabled={!isValid}
            style={{
              background: '#aa3bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              padding: '8px 16px',
              cursor: isValid ? 'pointer' : 'not-allowed',
              opacity: isValid ? 1 : 0.5,
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

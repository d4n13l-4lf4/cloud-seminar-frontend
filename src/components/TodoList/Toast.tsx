interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
}

export function Toast({ message, visible, onDismiss }: ToastProps) {
  if (!visible) return null;

  const timer = setTimeout(() => {
    onDismiss();
  }, 30000);

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        position: 'fixed',
        top: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#ef4444',
        color: '#fff',
        padding: '12px 16px',
        borderRadius: '6px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        zIndex: 9999,
        fontSize: '14px',
        maxWidth: '90vw',
        textAlign: 'center',
      }}
    >
      {message}
      <button
        onClick={() => {
          clearTimeout(timer);
          onDismiss();
        }}
        style={{
          marginLeft: '12px',
          background: 'transparent',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        ✕
      </button>
    </div>
  );
}

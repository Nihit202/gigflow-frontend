import { Trash2, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
  leadName: string;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  leadName,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm card p-6 animate-scale-in">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 bg-crimson-100 dark:bg-crimson-900/30 rounded-xl flex items-center justify-center">
            <Trash2 size={18} className="text-crimson-600 dark:text-crimson-400" />
          </div>
          <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg">
            <X size={16} />
          </button>
        </div>

        <h3 className="font-display text-lg font-semibold text-ink-950 dark:text-ink-50 mb-2">
          Delete Lead?
        </h3>
        <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">
          Are you sure you want to delete{' '}
          <span className="font-medium text-ink-800 dark:text-ink-200">{leadName}</span>? This
          action cannot be undone.
        </p>

        <div className="flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1 justify-center">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="btn-danger flex-1 justify-center"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Delete'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

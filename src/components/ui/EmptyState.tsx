import { Users, Plus } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  isFiltered?: boolean;
}

export default function EmptyState({
  title = 'No leads yet',
  description = 'Create your first lead to get started',
  action,
  isFiltered,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-up">
      <div className="w-14 h-14 bg-ink-100 dark:bg-ink-800 rounded-2xl flex items-center justify-center mb-4">
        <Users size={24} className="text-ink-400 dark:text-ink-500" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-800 dark:text-ink-200 mb-1">
        {isFiltered ? 'No results found' : title}
      </h3>
      <p className="text-sm text-ink-400 dark:text-ink-500 max-w-xs mb-6">
        {isFiltered ? 'Try adjusting your filters or search term' : description}
      </p>
      {action && !isFiltered && (
        <button onClick={action.onClick} className="btn-primary">
          <Plus size={16} /> {action.label}
        </button>
      )}
    </div>
  );
}

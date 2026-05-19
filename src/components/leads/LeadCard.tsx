import { Lead } from '@/types';
import { getStatusColor, getSourceIcon, formatRelativeDate, getInitials, cn } from '@/utils';
import { Pencil, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LeadCardProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export default function LeadCard({ lead, onEdit, onDelete }: LeadCardProps) {
  return (
    <div className="card p-5 hover:shadow-md transition-all duration-200 group animate-fade-up">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-ink-600 dark:text-ink-300">
              {getInitials(lead.name)}
            </span>
          </div>
          <div className="min-w-0">
            <h3 className="font-medium text-ink-900 dark:text-ink-100 text-sm truncate">
              {lead.name}
            </h3>
            <p className="text-xs text-ink-400 dark:text-ink-500 truncate">{lead.email}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <Link
            to={`/leads/${lead._id}`}
            className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 dark:hover:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <ExternalLink size={14} />
          </Link>
          <button
            onClick={() => onEdit(lead)}
            className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 dark:hover:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(lead)}
            className="p-1.5 rounded-lg text-ink-400 hover:text-crimson-600 dark:hover:text-crimson-400 hover:bg-crimson-50 dark:hover:bg-crimson-900/20 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Tags row */}
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        <span className={cn('text-xs font-medium px-2.5 py-1 rounded-lg', getStatusColor(lead.status))}>
          {lead.status}
        </span>
        <span className="text-xs text-ink-400 dark:text-ink-500 flex items-center gap-1">
          {getSourceIcon(lead.source)} {lead.source}
        </span>
        <span className="text-xs text-ink-400 dark:text-ink-500 ml-auto">
          {formatRelativeDate(lead.createdAt)}
        </span>
      </div>

      {lead.notes && (
        <p className="text-xs text-ink-500 dark:text-ink-400 mt-2 line-clamp-2 leading-relaxed">
          {lead.notes}
        </p>
      )}
    </div>
  );
}

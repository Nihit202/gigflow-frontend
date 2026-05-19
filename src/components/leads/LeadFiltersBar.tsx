import { Search, SlidersHorizontal, X } from 'lucide-react';
import { LeadFilters, LeadStatus, LeadSource, SortOrder } from '@/types';
import { cn } from '@/utils';

interface LeadFiltersBarProps {
  filters: LeadFilters;
  searchInput: string;
  onSearchChange: (val: string) => void;
  onFilterChange: (key: keyof LeadFilters, value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

const STATUS_OPTIONS: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Lost'];
const SOURCE_OPTIONS: LeadSource[] = ['Website', 'Instagram', 'Referral'];
const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'latest', label: 'Latest first' },
  { value: 'oldest', label: 'Oldest first' },
];

export default function LeadFiltersBar({
  filters,
  searchInput,
  onSearchChange,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
}: LeadFiltersBarProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 dark:text-ink-500 pointer-events-none"
        />
        <input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input pl-9"
          placeholder="Search by name or email…"
        />
        {searchInput && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 dark:hover:text-ink-200"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex items-center gap-2 flex-wrap">
        <SlidersHorizontal size={14} className="text-ink-400 dark:text-ink-500 flex-shrink-0" />

        <select
          value={filters.status ?? ''}
          onChange={(e) => onFilterChange('status', e.target.value)}
          className={cn(
            'input !w-auto !py-1.5 text-xs',
            filters.status && 'border-gold-400 dark:border-gold-500 text-gold-700 dark:text-gold-300'
          )}
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={filters.source ?? ''}
          onChange={(e) => onFilterChange('source', e.target.value)}
          className={cn(
            'input !w-auto !py-1.5 text-xs',
            filters.source && 'border-gold-400 dark:border-gold-500 text-gold-700 dark:text-gold-300'
          )}
        >
          <option value="">All Sources</option>
          {SOURCE_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={filters.sort ?? 'latest'}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          className="input !w-auto !py-1.5 text-xs"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-xs text-crimson-600 dark:text-crimson-400 hover:underline ml-auto"
          >
            <X size={12} /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

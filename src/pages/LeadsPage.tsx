import { useState, useCallback } from 'react';
import { Plus, Download } from 'lucide-react';
import { Lead, LeadFilters, LeadFormData } from '@/types';
import {
  useLeads,
  useCreateLead,
  useUpdateLead,
  useDeleteLead,
  useExportCSV,
} from '@/hooks/useLeads';
import { useDebounce } from '@/hooks/useDebounce';
import LeadCard from '@/components/leads/LeadCard';
import LeadFormModal from '@/components/leads/LeadFormModal';
import DeleteConfirmModal from '@/components/leads/DeleteConfirmModal';
import LeadFiltersBar from '@/components/leads/LeadFiltersBar';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';

function SkeletonCard() {
  return (
    <div className="card p-5">
      <div className="flex items-start gap-3">
        <div className="shimmer w-9 h-9 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="shimmer h-3.5 w-32 rounded" />
          <div className="shimmer h-3 w-48 rounded" />
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <div className="shimmer h-6 w-20 rounded-lg" />
        <div className="shimmer h-6 w-16 rounded-lg" />
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const [filters, setFilters] = useState<LeadFilters>({
    sort: 'latest',
    page: 1,
    limit: 10,
  });
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  const [formOpen, setFormOpen] = useState(false);
  const [editLead, setEditLead] = useState<Lead | undefined>();
  const [deleteLead, setDeleteLead] = useState<Lead | undefined>();

  const activeFilters: LeadFilters = {
    ...filters,
    search: debouncedSearch || undefined,
    page: debouncedSearch !== searchInput ? 1 : filters.page,
  };

  const { data: leadsRes, isLoading, isFetching } = useLeads(activeFilters);
  const createMutation = useCreateLead();
  const updateMutation = useUpdateLead();
  const deleteMutation = useDeleteLead();
  const exportMutation = useExportCSV();

  const leads = leadsRes?.data ?? [];
  const meta = leadsRes?.meta;

  const hasActiveFilters = !!(
    filters.status ||
    filters.source ||
    debouncedSearch
  );

  const handleFilterChange = useCallback(
    (key: keyof LeadFilters, value: string) => {
      setFilters((prev) => ({
        ...prev,
        [key]: value || undefined,
        page: 1,
      }));
    },
    []
  );

  const handleClearFilters = () => {
    setFilters({ sort: 'latest', page: 1, limit: 10 });
    setSearchInput('');
  };

  const handleSubmit = async (data: LeadFormData) => {
    if (editLead) {
      await updateMutation.mutateAsync({ id: editLead._id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setFormOpen(false);
    setEditLead(undefined);
  };

  const handleEdit = (lead: Lead) => {
    setEditLead(lead);
    setFormOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteLead) return;
    await deleteMutation.mutateAsync(deleteLead._id);
    setDeleteLead(undefined);
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 animate-fade-up">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-950 dark:text-ink-50">
            Leads
          </h1>
          {meta && (
            <p className="text-sm text-ink-400 dark:text-ink-500 mt-0.5">
              {meta.total} total
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportMutation.mutate()}
            disabled={exportMutation.isPending}
            className="btn-secondary hidden sm:inline-flex"
          >
            <Download size={15} />
            {exportMutation.isPending ? 'Exporting…' : 'Export CSV'}
          </button>
          <button
            onClick={() => {
              setEditLead(undefined);
              setFormOpen(true);
            }}
            className="btn-primary"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New Lead</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-4 animate-fade-up" style={{ animationDelay: '50ms' }}>
        <LeadFiltersBar
          filters={filters}
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Loading skeleton */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : leads.length === 0 ? (
        <EmptyState
          isFiltered={hasActiveFilters}
          action={{ label: 'Add your first lead', onClick: () => setFormOpen(true) }}
        />
      ) : (
        <>
          {/* Fetching overlay indicator */}
          {isFetching && !isLoading && (
            <div className="flex items-center gap-2 text-xs text-ink-400 dark:text-ink-500 mb-3 animate-fade-in">
              <span className="w-3 h-3 border-2 border-ink-300 border-t-ink-600 dark:border-ink-600 dark:border-t-ink-300 rounded-full animate-spin" />
              Updating…
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {leads.map((lead, i) => (
              <div key={lead._id} style={{ animationDelay: `${i * 30}ms` }}>
                <LeadCard
                  lead={lead}
                  onEdit={handleEdit}
                  onDelete={setDeleteLead}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <div className="mt-6 card p-4">
              <Pagination
                meta={meta}
                onPageChange={(p) => setFilters((prev) => ({ ...prev, page: p }))}
              />
            </div>
          )}
        </>
      )}

      {/* Mobile export button */}
      <div className="sm:hidden mt-4">
        <button
          onClick={() => exportMutation.mutate()}
          disabled={exportMutation.isPending}
          className="btn-secondary w-full justify-center"
        >
          <Download size={15} />
          {exportMutation.isPending ? 'Exporting…' : 'Export CSV'}
        </button>
      </div>

      {/* Modals */}
      <LeadFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditLead(undefined);
        }}
        onSubmit={handleSubmit}
        lead={editLead}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirmModal
        isOpen={!!deleteLead}
        onClose={() => setDeleteLead(undefined)}
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
        leadName={deleteLead?.name ?? ''}
      />
    </div>
  );
}

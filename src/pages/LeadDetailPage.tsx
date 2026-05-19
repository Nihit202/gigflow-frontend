import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Calendar, Mail, Tag, Globe } from 'lucide-react';
import { useState } from 'react';
import { useLead, useUpdateLead, useDeleteLead } from '@/hooks/useLeads';
import { LeadFormData } from '@/types';
import { getStatusColor, getSourceIcon, formatDate, getInitials, cn } from '@/utils';
import LeadFormModal from '@/components/leads/LeadFormModal';
import DeleteConfirmModal from '@/components/leads/DeleteConfirmModal';

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 bg-ink-100 dark:bg-ink-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={14} className="text-ink-500 dark:text-ink-400" />
      </div>
      <div>
        <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p className="text-sm text-ink-800 dark:text-ink-200 font-medium">{value}</p>
      </div>
    </div>
  );
}

export default function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: res, isLoading, error } = useLead(id ?? '');
  const updateMutation = useUpdateLead();
  const deleteMutation = useDeleteLead();

  const lead = res?.data;

  const handleUpdate = async (data: LeadFormData) => {
    if (!id) return;
    await updateMutation.mutateAsync({ id, data });
    setEditOpen(false);
  };

  const handleDelete = async () => {
    if (!id) return;
    await deleteMutation.mutateAsync(id);
    navigate('/leads');
  };

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 max-w-2xl mx-auto">
        <div className="shimmer h-5 w-24 rounded mb-8" />
        <div className="card p-8 space-y-4">
          <div className="shimmer h-12 w-12 rounded-full" />
          <div className="shimmer h-6 w-48 rounded" />
          <div className="shimmer h-4 w-32 rounded" />
          <div className="space-y-4 mt-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="shimmer h-12 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="p-6 md:p-8 max-w-2xl mx-auto">
        <div className="card p-12 text-center">
          <p className="text-ink-500 dark:text-ink-400 mb-4">Lead not found</p>
          <Link to="/leads" className="btn-secondary">
            Back to Leads
          </Link>
        </div>
      </div>
    );
  }

  const createdByUser = lead.createdBy as unknown as { name: string; email: string } | null;

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto animate-fade-up">
      {/* Back */}
      <Link
        to="/leads"
        className="inline-flex items-center gap-2 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 mb-6 transition-colors"
      >
        <ArrowLeft size={15} /> Back to Leads
      </Link>

      <div className="card overflow-hidden">
        {/* Hero bar */}
        <div className="bg-ink-950 dark:bg-ink-900 px-8 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                <span className="font-display text-lg font-bold text-gold-400">
                  {getInitials(lead.name)}
                </span>
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-white">{lead.name}</h1>
                <p className="text-ink-400 text-sm">{lead.email}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setEditOpen(true)}
                className="p-2 rounded-xl bg-ink-800 text-ink-300 hover:bg-ink-700 hover:text-white transition-colors"
              >
                <Pencil size={15} />
              </button>
              <button
                onClick={() => setDeleteOpen(true)}
                className="p-2 rounded-xl bg-ink-800 text-ink-300 hover:bg-crimson-600 hover:text-white transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          {/* Status badge */}
          <div className="mt-4">
            <span className={cn('text-xs font-medium px-3 py-1.5 rounded-lg', getStatusColor(lead.status))}>
              {lead.status}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-8 space-y-5">
          <DetailRow icon={Mail} label="Email" value={lead.email} />
          <DetailRow
            icon={Globe}
            label="Source"
            value={`${getSourceIcon(lead.source)} ${lead.source}`}
          />
          <DetailRow icon={Tag} label="Status" value={lead.status} />
          <DetailRow
            icon={Calendar}
            label="Created"
            value={formatDate(lead.createdAt)}
          />
          {createdByUser && (
            <DetailRow
              icon={Tag}
              label="Created by"
              value={`${createdByUser.name} (${createdByUser.email})`}
            />
          )}

          {lead.notes && (
            <div className="pt-4 border-t border-ink-100 dark:border-ink-800">
              <p className="label mb-2">Notes</p>
              <p className="text-sm text-ink-700 dark:text-ink-300 leading-relaxed whitespace-pre-wrap bg-ink-50 dark:bg-ink-800/50 rounded-xl p-4">
                {lead.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      <LeadFormModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        onSubmit={handleUpdate}
        lead={lead}
        isLoading={updateMutation.isPending}
      />

      <DeleteConfirmModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
        leadName={lead.name}
      />
    </div>
  );
}

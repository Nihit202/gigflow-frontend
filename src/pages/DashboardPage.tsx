import { useLeadStats } from '@/hooks/useLeads';
import { useAuthStore } from '@/store/authStore';
import { LeadStatus } from '@/types';
import { Users, TrendingUp, Target, XCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils';

const STATUS_CONFIG: Record<
  LeadStatus,
  { label: string; color: string; icon: React.ElementType; bg: string }
> = {
  New: {
    label: 'New',
    color: 'text-sage-600 dark:text-sage-400',
    bg: 'bg-sage-50 dark:bg-sage-900/20',
    icon: Users,
  },
  Contacted: {
    label: 'Contacted',
    color: 'text-gold-600 dark:text-gold-400',
    bg: 'bg-gold-50 dark:bg-gold-900/20',
    icon: TrendingUp,
  },
  Qualified: {
    label: 'Qualified',
    color: 'text-ink-700 dark:text-ink-300',
    bg: 'bg-ink-100 dark:bg-ink-800',
    icon: Target,
  },
  Lost: {
    label: 'Lost',
    color: 'text-crimson-600 dark:text-crimson-400',
    bg: 'bg-crimson-50 dark:bg-crimson-900/20',
    icon: XCircle,
  },
};

function SkeletonCard() {
  return (
    <div className="card p-6">
      <div className="shimmer h-4 w-20 rounded-lg mb-4" />
      <div className="shimmer h-8 w-16 rounded-lg mb-2" />
      <div className="shimmer h-3 w-28 rounded-lg" />
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: statsRes, isLoading } = useLeadStats();
  const stats = statsRes?.data;

  const conversionRate =
    stats && stats.overview.total > 0
      ? Math.round((stats.overview.byStatus.Qualified / stats.overview.total) * 100)
      : 0;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <p className="text-sm text-ink-400 dark:text-ink-500 mb-1">
          {greeting()}, {user?.name?.split(' ')[0]} 👋
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-950 dark:text-ink-50">
          Pipeline Overview
        </h1>
      </div>

      {/* Total + Conversion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <div
              className="card p-6 animate-fade-up"
              style={{ animationDelay: '50ms' }}
            >
              <p className="label">Total Leads</p>
              <p className="font-display text-5xl font-bold text-ink-950 dark:text-ink-50 mt-1">
                {stats?.overview.total ?? 0}
              </p>
              <Link
                to="/leads"
                className="inline-flex items-center gap-1 text-sm text-gold-600 dark:text-gold-400 mt-3 hover:gap-2 transition-all"
              >
                View all leads <ArrowRight size={14} />
              </Link>
            </div>

            <div
              className="card p-6 bg-ink-950 dark:bg-gold-400 border-0 animate-fade-up"
              style={{ animationDelay: '100ms' }}
            >
              <p className="text-xs font-medium text-ink-400 dark:text-ink-950 uppercase tracking-wider mb-1">
                Conversion Rate
              </p>
              <p className="font-display text-5xl font-bold text-white dark:text-ink-950 mt-1">
                {conversionRate}%
              </p>
              <p className="text-sm text-ink-400 dark:text-ink-700 mt-3">
                Qualified leads out of total
              </p>
            </div>
          </>
        )}
      </div>

      {/* Status breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : (Object.entries(STATUS_CONFIG) as [LeadStatus, typeof STATUS_CONFIG[LeadStatus]][]).map(
              ([status, config], i) => {
                const count = stats?.overview.byStatus[status] ?? 0;
                const Icon = config.icon;
                return (
                  <div
                    key={status}
                    className="card p-5 animate-fade-up"
                    style={{ animationDelay: `${(i + 2) * 50}ms` }}
                  >
                    <div
                      className={cn(
                        'w-9 h-9 rounded-xl flex items-center justify-center mb-3',
                        config.bg
                      )}
                    >
                      <Icon size={18} className={config.color} />
                    </div>
                    <p className="font-display text-3xl font-bold text-ink-950 dark:text-ink-50">
                      {count}
                    </p>
                    <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">{config.label}</p>
                  </div>
                );
              }
            )}
      </div>

      {/* Source breakdown */}
      {stats && stats.bySource.length > 0 && (
        <div className="card p-6 animate-fade-up" style={{ animationDelay: '350ms' }}>
          <h2 className="font-display text-lg font-semibold text-ink-950 dark:text-ink-50 mb-4">
            Leads by Source
          </h2>
          <div className="space-y-3">
            {stats.bySource.map((s) => {
              const pct = stats.overview.total
                ? Math.round((s.count / stats.overview.total) * 100)
                : 0;
              return (
                <div key={s._id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-ink-700 dark:text-ink-300 font-medium">
                      {s._id}
                    </span>
                    <span className="text-ink-400 dark:text-ink-500 font-mono text-xs">
                      {s.count} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 bg-ink-100 dark:bg-ink-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-ink-950 dark:bg-gold-400 rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

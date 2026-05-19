import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { LeadStatus, LeadSource } from '@/types';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const getStatusColor = (status: LeadStatus) => {
  const map: Record<LeadStatus, string> = {
    New: 'bg-sage-100 text-sage-700 dark:bg-sage-900/40 dark:text-sage-300',
    Contacted: 'bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-300',
    Qualified: 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200',
    Lost: 'bg-crimson-100 text-crimson-700 dark:bg-crimson-900/40 dark:text-crimson-300',
  };
  return map[status];
};

export const getSourceIcon = (source: LeadSource): string => {
  const map: Record<LeadSource, string> = {
    Website: '🌐',
    Instagram: '📸',
    Referral: '🤝',
  };
  return map[source];
};

export const formatDate = (dateStr: string): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));
};

export const formatRelativeDate = (dateStr: string): string => {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(dateStr);
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

import React from 'react';
import { getRelativeDateString } from '../utils/dateHelpers';

export function PriorityBadge({ priority, className = '' }) {
  let colors = '';
  switch (priority) {
    case 'High':
      colors = 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900/50';
      break;
    case 'Medium':
      colors = 'bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50';
      break;
    case 'Low':
    default:
      colors = 'bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider ${colors} ${className}`}>
      {priority}
    </span>
  );
}

export function CategoryBadge({ category, className = '' }) {
  let colors = '';
  switch (category) {
    case 'Work':
      colors = 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400';
      break;
    case 'Personal':
      colors = 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400';
      break;
    case 'Dev':
      colors = 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400';
      break;
    case 'Design':
      colors = 'bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400';
      break;
    default:
      colors = 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-transparent ${colors} ${className}`}>
      {category}
    </span>
  );
}

export function DueDateBadge({ dueDate, completed = false, className = '' }) {
  const relative = getRelativeDateString(dueDate, completed);
  if (!relative) return null;

  let colors = '';
  switch (relative.type) {
    case 'overdue':
      colors = 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900/50';
      break;
    case 'today':
      colors = 'bg-indigo-50 text-indigo-600 border border-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900/50';
      break;
    case 'tomorrow':
      colors = 'bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
      break;
    case 'normal':
    default:
      colors = 'bg-slate-50 text-slate-500 border border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-800';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors} ${className}`}>
      {relative.text}
    </span>
  );
}

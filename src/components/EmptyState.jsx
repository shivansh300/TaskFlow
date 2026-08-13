import React from 'react';
import { Inbox, Search, CheckCircle2 } from 'lucide-react';

export default function EmptyState({ type = 'tasks', title, description, actionText, onAction }) {
  const getIcon = () => {
    switch (type) {
      case 'search':
        return <Search size={40} className="text-slate-300 dark:text-slate-600" />;
      case 'completed':
        return <CheckCircle2 size={40} className="text-slate-300 dark:text-slate-600" />;
      case 'tasks':
      default:
        return <Inbox size={40} className="text-slate-300 dark:text-slate-600" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-900/10">
      <div className="mb-4 p-4 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700/50">
        {getIcon()}
      </div>
      <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
        {title || (type === 'search' ? 'No tasks found' : 'No tasks yet')}
      </h3>
      <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mb-6 leading-normal">
        {description || (type === 'search' ? 'Try changing your search or filters.' : 'Create your first task to get started.')}
      </p>
      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl transition shadow-sm hover:shadow active:scale-95 duration-100"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}

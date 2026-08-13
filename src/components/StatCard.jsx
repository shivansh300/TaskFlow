import React from 'react';

export default function StatCard({ label, value, icon: Icon, color }) {
  let iconBg = '';
  let iconColor = '';
  switch (color) {
    case 'indigo':
      iconBg = 'bg-indigo-50 dark:bg-indigo-950/45';
      iconColor = 'text-indigo-600 dark:text-indigo-400';
      break;
    case 'emerald':
      iconBg = 'bg-emerald-50 dark:bg-emerald-950/45';
      iconColor = 'text-emerald-600 dark:text-emerald-400';
      break;
    case 'amber':
      iconBg = 'bg-amber-50 dark:bg-amber-950/45';
      iconColor = 'text-amber-600 dark:text-amber-400';
      break;
    case 'red':
      iconBg = 'bg-red-50 dark:bg-red-950/45';
      iconColor = 'text-red-600 dark:text-red-400';
      break;
    default:
      iconBg = 'bg-slate-50 dark:bg-slate-800';
      iconColor = 'text-slate-600 dark:text-slate-400';
      break;
  }

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 flex flex-col items-start shadow-sm hover:shadow-md transition-shadow duration-150 w-full">
      <div className={`p-2.5 rounded-xl ${iconBg} ${iconColor} mb-4`}>
        <Icon size={20} />
      </div>
      <p className="text-sm font-medium text-slate-400 dark:text-slate-500 mb-1">{label}</p>
      <h3 className="text-3xl font-bold text-slate-800 dark:text-white font-sans">{value}</h3>
    </div>
  );
}

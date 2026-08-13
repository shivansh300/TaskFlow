import React from 'react';
import { PriorityBadge, CategoryBadge, DueDateBadge } from './Badge';

export default function TaskCard({ task, onEdit }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    // Add active drag class
    e.currentTarget.classList.add('opacity-40');
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('opacity-40');
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onEdit(task)}
      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-150 cursor-grab active:cursor-grabbing select-none"
    >
      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1.5 leading-snug break-words">
        {task.title}
      </h4>
      
      {task.description && (
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-3.5 line-clamp-2 leading-relaxed break-words">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap gap-1.5 mt-auto">
        <PriorityBadge priority={task.priority} />
        <DueDateBadge dueDate={task.dueDate} completed={task.completed} />
        <CategoryBadge category={task.category} />
      </div>
    </div>
  );
}

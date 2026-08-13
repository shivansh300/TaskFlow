import React from 'react';
import { Trash2 } from 'lucide-react';
import { PriorityBadge, CategoryBadge, DueDateBadge } from './Badge';
import { useTasks } from '../context/TaskContext';

export default function TaskRow({ task, onEdit, onDelete }) {
  const { toggleTaskCompletion } = useTasks();

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    toggleTaskCompletion(task.id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(task);
  };

  const getPriorityDotColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500 dark:bg-red-400';
      case 'Medium':
        return 'bg-amber-500 dark:bg-amber-400';
      case 'Low':
      default:
        return 'bg-slate-400 dark:bg-slate-500';
    }
  };

  return (
    <div
      onClick={() => onEdit(task)}
      className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl hover:shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-150 cursor-pointer group"
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0 mr-3">
        {/* Circle Checkbox */}
        <button
          type="button"
          onClick={handleCheckboxClick}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            task.completed
              ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-500'
              : 'border-slate-300 hover:border-indigo-500 dark:border-slate-600 dark:hover:border-indigo-400'
          }`}
          aria-label={task.completed ? 'Mark task incomplete' : 'Mark task complete'}
        >
          {task.completed && (
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Priority Dot */}
        <span
          className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${getPriorityDotColor(task.priority)}`}
          title={`${task.priority} Priority`}
        />

        {/* Task Title */}
        <span
          className={`text-slate-700 dark:text-slate-200 text-sm font-semibold truncate ${
            task.completed ? 'line-through text-slate-400 dark:text-slate-500 font-normal' : ''
          }`}
        >
          {task.title}
        </span>
      </div>

      <div className="flex items-center gap-2.5 flex-shrink-0">
        {/* Category Badge */}
        <CategoryBadge category={task.category} className="hidden sm:inline-flex" />

        {/* Due Date Badge */}
        <DueDateBadge dueDate={task.dueDate} completed={task.completed} />

        {/* Delete button */}
        <button
          type="button"
          onClick={handleDeleteClick}
          className="p-1 text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50"
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

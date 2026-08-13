import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { getTodayDateString } from '../utils/dateHelpers';
import { AlertCircle } from 'lucide-react';

export default function TaskModal({ isOpen, onClose, taskToEdit = null }) {
  const { addTask, updateTask } = useTasks();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Work');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('To Do');
  
  const [errors, setErrors] = useState({});

  // Reset or load initial form fields when taskToEdit or isOpen changes
  useEffect(() => {
    if (isOpen) {
      if (taskToEdit) {
        setTitle(taskToEdit.title || '');
        setDescription(taskToEdit.description || '');
        setPriority(taskToEdit.priority || 'Medium');
        setCategory(taskToEdit.category || 'Work');
        setDueDate(taskToEdit.dueDate || '');
        setStatus(taskToEdit.status || 'To Do');
      } else {
        // Reset to default new task values
        setTitle('');
        setDescription('');
        setPriority('Medium');
        setCategory('Work');
        setDueDate(getTodayDateString());
        setStatus('To Do');
      }
      setErrors({});
    }
  }, [isOpen, taskToEdit]);

  // Handle escape press to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validations
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Task title is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      dueDate,
      status,
    };

    if (taskToEdit) {
      updateTask({ ...taskToEdit, ...taskData });
    } else {
      addTask(taskData);
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm transition-opacity" 
      />

      {/* Form Container */}
      <div className="relative bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-xl border border-slate-100 dark:border-slate-700/60 z-10 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-5 font-sans">
          {taskToEdit ? 'Edit Task' : 'Create New Task'}
        </h3>

        {/* Global errors block */}
        {Object.keys(errors).length > 0 && (
          <div className="mb-4 p-3.5 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center gap-2.5 text-xs text-red-600 dark:text-red-400 font-semibold">
            <AlertCircle size={16} />
            <span>Please fill in all required fields marked in red.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title Input */}
          <div>
            <label htmlFor="task-title" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="task-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
              }}
              placeholder="e.g. Plan launch campaign"
              className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border ${
                errors.title 
                  ? 'border-red-400 focus:ring-red-400/30' 
                  : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/20'
              } rounded-2xl focus:outline-none focus:ring-4 dark:text-white transition-all text-sm`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.title}</p>
            )}
          </div>

          {/* Description Input */}
          <div>
            <label htmlFor="task-description" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Description
            </label>
            <textarea
              id="task-description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about this task..."
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition-all text-sm resize-none"
            />
          </div>

          {/* Grid Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority */}
            <div>
              <label htmlFor="task-priority" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Priority
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition-all text-sm cursor-pointer"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="task-category" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Category
              </label>
              <select
                id="task-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition-all text-sm cursor-pointer"
              >
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Dev">Dev</option>
                <option value="Design">Design</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label htmlFor="task-duedate" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Due Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="task-duedate"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (errors.dueDate) setErrors(prev => ({ ...prev, dueDate: '' }));
                }}
                className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border ${
                  errors.dueDate 
                    ? 'border-red-400 focus:ring-red-400/30' 
                    : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/20'
                } rounded-2xl focus:outline-none focus:ring-4 dark:text-white transition-all text-sm cursor-pointer`}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.dueDate}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label htmlFor="task-status" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Status
              </label>
              <select
                id="task-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition-all text-sm cursor-pointer"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-sm hover:shadow active:scale-95 duration-100 transition-all"
            >
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

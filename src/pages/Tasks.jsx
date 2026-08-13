import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskRow from '../components/TaskRow';
import BoardView from '../components/BoardView';
import TaskModal from '../components/TaskModal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { LayoutGrid, List, Plus, Search } from 'lucide-react';

export default function Tasks() {
  const { tasks, deleteTask, preferences } = useTasks();
  
  // Page toggle state
  const [view, setView] = useState(preferences.defaultView || 'List');
  
  // Filter states
  const [activeTab, setActiveTab] = useState('All'); // 'All' | 'Active' | 'Completed'
  const [priorityFilter, setPriorityFilter] = useState('All priorities'); // 'All priorities' | 'Low' | 'Medium' | 'High'
  const [sortBy, setSortBy] = useState('Due date'); // 'Due date' | 'Priority' | 'Created date' | 'Title'
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  
  // Delete confirm dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Helper values for counts
  const totalTasksCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.filter(t => !t.completed).length;

  // Filter & Sort Logic
  const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };

  const filteredTasks = tasks
    .filter(task => {
      // 1. Tab filter (All, Active, Completed)
      if (activeTab === 'Active') return !task.completed;
      if (activeTab === 'Completed') return task.completed;
      return true;
    })
    .filter(task => {
      // 2. Priority dropdown filter
      if (priorityFilter === 'All priorities') return true;
      return task.priority === priorityFilter;
    })
    .filter(task => {
      // 3. Search query filter
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.description.toLowerCase().includes(query);
      return matchTitle || matchDesc;
    })
    .sort((a, b) => {
      // 4. Sorting logic
      if (sortBy === 'Due date') {
        // Sort incomplete first, then due date ascending (earliest/overdue first)
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sortBy === 'Priority') {
        // High priority first (weight 3)
        return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
      }
      if (sortBy === 'Created date') {
        // Newest created tasks first
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'Title') {
        // Alphabetical ascending
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleDeleteTaskTrigger = (task) => {
    setTaskToDelete(task);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-200">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight font-sans">
            Tasks
          </h1>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-1 font-sans">
            {totalTasksCount} {totalTasksCount === 1 ? 'task' : 'tasks'} · {completedCount} completed
          </p>
        </div>

        {/* View toggles and Add button */}
        <div className="flex items-center gap-3">
          {/* Toggle list/board buttons */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex border border-slate-200/50 dark:border-slate-700/60 shadow-inner">
            <button
              onClick={() => setView('List')}
              className={`p-2 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-all ${
                view === 'List'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
              aria-label="List View"
            >
              <List size={14} strokeWidth={2.5} />
              <span className="hidden sm:inline">List</span>
            </button>
            <button
              onClick={() => setView('Board')}
              className={`p-2 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-all ${
                view === 'Board'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
              aria-label="Board View"
            >
              <LayoutGrid size={14} strokeWidth={2.5} />
              <span className="hidden sm:inline">Board</span>
            </button>
          </div>

          {/* New Task Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition shadow-sm active:scale-95 duration-100"
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>New task</span>
          </button>
        </div>
      </div>

      {/* Filter Options Controls */}
      <div className="flex flex-col gap-4 bg-white dark:bg-slate-800 p-4 border border-slate-200 dark:border-slate-700/80 rounded-2xl shadow-sm">
        {/* Row 1: Tab Pills */}
        <div className="flex border-b border-slate-100 dark:border-slate-700/50 pb-3 flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('All')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
              activeTab === 'All'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                : 'bg-slate-50 text-slate-500 border-slate-200/60 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            All ({totalTasksCount})
          </button>
          <button
            onClick={() => setActiveTab('Active')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
              activeTab === 'Active'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                : 'bg-slate-50 text-slate-500 border-slate-200/60 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setActiveTab('Completed')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
              activeTab === 'Completed'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                : 'bg-slate-50 text-slate-500 border-slate-200/60 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Row 2: Search, Priority and Sorting */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 dark:text-white transition-all text-xs font-medium"
            />
          </div>

          {/* Filters Select boxes */}
          <div className="flex gap-2 flex-wrap">
            {/* Priority filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <option value="All priorities">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <option value="Due date">Sort: Due date</option>
              <option value="Priority">Sort: Priority</option>
              <option value="Created date">Sort: Created date</option>
              <option value="Title">Sort: Title</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area: Render list or board */}
      <div className="relative">
        {filteredTasks.length > 0 ? (
          view === 'List' ? (
            <div className="space-y-2.5">
              {filteredTasks.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTaskTrigger}
                />
              ))}
            </div>
          ) : (
            <BoardView
              tasksFiltered={filteredTasks}
              onEdit={handleEditTask}
            />
          )
        ) : (
          <EmptyState
            type={searchQuery.trim() ? 'search' : activeTab === 'Completed' ? 'completed' : 'tasks'}
            title={
              searchQuery.trim()
                ? 'No tasks found'
                : activeTab === 'Completed'
                ? 'No completed tasks yet'
                : 'No tasks here'
            }
            description={
              searchQuery.trim()
                ? 'Try changing your search or filters.'
                : activeTab === 'Completed'
                ? 'Tasks marked complete will appear here.'
                : 'Add a new task to get started.'
            }
            actionText={!searchQuery.trim() && activeTab !== 'Completed' ? 'Create first task' : null}
            onAction={() => setIsModalOpen(true)}
          />
        )}
      </div>

      {/* Task Modal (New/Edit) */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTaskToEdit(null);
        }}
        taskToEdit={taskToEdit}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setTaskToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete task?"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
}

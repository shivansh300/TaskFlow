import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { getTodayDateString, formatLongDate, isOverdue } from '../utils/dateHelpers';
import StatCard from '../components/StatCard';
import TaskRow from '../components/TaskRow';
import TaskModal from '../components/TaskModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { Layers, CheckCircle2, Clock, AlertTriangle, Plus } from 'lucide-react';

export default function Dashboard() {
  const { tasks, addTask, deleteTask } = useTasks();
  const navigate = useNavigate();
  
  const [quickTitle, setQuickTitle] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  
  // Deletion confirm dialog states
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const todayStr = getTodayDateString();

  // Dynamic statistics
  const totalTasksCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;
  const overdueCount = tasks.filter(t => isOverdue(t.dueDate, t.completed)).length;

  // Greeting logic based on current hour
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Today's Tasks: Due today or Overdue (Incomplete)
  const todayTasks = tasks.filter(task => {
    // Show all tasks due today, plus incomplete overdue tasks
    const isDueToday = task.dueDate === todayStr;
    const isOverdueTask = isOverdue(task.dueDate, task.completed);
    return isDueToday || isOverdueTask;
  }).sort((a, b) => {
    // Sort: incomplete overdue first, then incomplete today, then completed today
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    return a.dueDate.localeCompare(b.dueDate);
  });

  const todayDueIncompleteCount = tasks.filter(t => !t.completed && t.dueDate === todayStr).length;

  // Due Soon: Incomplete tasks due in the future (tomorrow or later), sorted by due date
  const dueSoonTasks = tasks
    .filter(task => !task.completed && task.dueDate > todayStr)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3); // Display top 3 upcoming

  const handleQuickAdd = (e) => {
    if (e) e.preventDefault();
    if (!quickTitle.trim()) return;

    addTask({
      title: quickTitle.trim(),
      description: '',
      priority: 'Medium',
      category: 'Work',
      dueDate: todayStr,
      status: 'To Do',
    });
    setQuickTitle('');
  };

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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-200">
      {/* Top Banner Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 mb-1">
            {formatLongDate(todayStr)}
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight font-sans">
            {getGreeting()}, Maya
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {todayDueIncompleteCount} {todayDueIncompleteCount === 1 ? 'task' : 'tasks'} due today
          </p>
        </div>
      </div>

      {/* Quick Add Bar */}
      <form onSubmit={handleQuickAdd} className="flex gap-2 bg-white dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700/80 rounded-2xl shadow-sm focus-within:ring-4 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 transition-all">
        <input
          type="text"
          value={quickTitle}
          onChange={(e) => setQuickTitle(e.target.value)}
          placeholder="Add a task for today... press Enter to save"
          className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-800 dark:text-white outline-none placeholder-slate-400 dark:placeholder-slate-500"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition shadow-sm active:scale-95 duration-100"
        >
          <Plus size={14} strokeWidth={2.5} />
          <span>Add task</span>
        </button>
      </form>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total tasks" value={totalTasksCount} icon={Layers} color="indigo" />
        <StatCard label="Completed" value={completedCount} icon={CheckCircle2} color="emerald" />
        <StatCard label="Pending" value={pendingCount} icon={Clock} color="amber" />
        <StatCard label="Overdue" value={overdueCount} icon={AlertTriangle} color="red" />
      </div>

      {/* Main Grid: Today's Tasks & Due Soon */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Tasks */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
              Today's Tasks
            </h2>
            <button
              onClick={() => navigate('/tasks')}
              className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View all tasks
            </button>
          </div>
          
          <div className="space-y-2.5">
            {todayTasks.length > 0 ? (
              todayTasks.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTaskTrigger}
                />
              ))
            ) : (
              <div className="p-8 text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
                <p className="text-sm text-slate-400 dark:text-slate-500">
                  No tasks due today. Hooray! 🎉
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Due Soon */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
            Due soon
          </h2>
          
          <div className="space-y-2.5">
            {dueSoonTasks.length > 0 ? (
              dueSoonTasks.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTaskTrigger}
                />
              ))
            ) : (
              <div className="p-8 text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
                <p className="text-sm text-slate-400 dark:text-slate-500">
                  No upcoming tasks.
                </p>
              </div>
            )}
          </div>
        </div>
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

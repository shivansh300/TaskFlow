import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import BoardView from '../components/BoardView';
import TaskModal from '../components/TaskModal';
import { LayoutGrid, List, Plus } from 'lucide-react';

export default function Board() {
  const { tasks } = useTasks();
  const navigate = useNavigate();

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-200">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight font-sans">
            Board
          </h1>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-1 font-sans">
            Drag cards between columns to update their status
          </p>
        </div>

        {/* View toggles and Add button */}
        <div className="flex items-center gap-3">
          {/* Toggle list/board buttons */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex border border-slate-200/50 dark:border-slate-700/60 shadow-inner">
            <button
              onClick={() => navigate('/tasks')}
              className="p-2 rounded-lg flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all"
              aria-label="List View"
            >
              <List size={14} strokeWidth={2.5} />
              <span className="hidden sm:inline">List</span>
            </button>
            <button
              className="p-2 rounded-lg flex items-center gap-1.5 text-xs font-bold bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm transition-all"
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

      {/* Kanban Board Container */}
      <BoardView
        tasksFiltered={tasks}
        onEdit={handleEditTask}
      />

      {/* Task Modal (New/Edit) */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTaskToEdit(null);
        }}
        taskToEdit={taskToEdit}
      />
    </div>
  );
}

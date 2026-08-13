import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from './TaskCard';
import ConfirmDialog from './ConfirmDialog';

export default function BoardView({ tasksFiltered, onEdit }) {
  const { updateTask } = useTasks();
  
  // Status columns configuration
  const columns = [
    { title: 'To Do', status: 'To Do', colorDot: 'bg-slate-400' },
    { title: 'In Progress', status: 'In Progress', colorDot: 'bg-amber-500' },
    { title: 'Done', status: 'Done', colorDot: 'bg-emerald-500' },
  ];

  // Drag and drop event handlers
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;

    // Find the dropped task
    const task = tasksFiltered.find(t => t.id === taskId);
    // If the task exists in the current filtered set (or main tasks list), update its status
    if (task && task.status !== targetStatus) {
      updateTask({ ...task, status: targetStatus });
    }
  };

  return (
    <div className="flex gap-4 md:grid md:grid-cols-3 md:gap-6 overflow-x-auto pb-4 custom-scrollbar snap-x snap-mandatory">
      {columns.map((col) => {
        // Filter tasks belonging to this column
        const columnTasks = tasksFiltered.filter(t => t.status === col.status);

        return (
          <div
            key={col.status}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.status)}
            className="flex-shrink-0 w-[290px] sm:w-[320px] md:w-auto bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-4 flex flex-col max-h-[75vh] snap-align-start"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${col.colorDot}`} />
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm font-sans">
                  {col.title}
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 px-2 py-0.5 rounded-full">
                {columnTasks.length}
              </span>
            </div>

            {/* Task Cards Stack */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar min-h-[150px]">
              {columnTasks.length > 0 ? (
                columnTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                  />
                ))
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center">
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    Drag tasks here
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getRelativeDate, getTodayDateString } from '../utils/dateHelpers';

const TaskContext = createContext();

export function useTasks() {
  return useContext(TaskContext);
}

export function TaskProvider({ children }) {
  // Theme state
  const [theme, setTheme] = useLocalStorage('taskflow_theme', 'light');
  
  // Settings & Preferences
  const [preferences, setPreferences] = useLocalStorage('taskflow_preferences', {
    defaultView: 'List',
    weekStartsOn: 'Monday',
    emailReminders: true,
  });

  // User auth and profile state
  const [user, setUser] = useLocalStorage('taskflow_user', {
    name: 'Maya Chen',
    email: 'maya.chen@example.com',
    plan: 'Free plan',
    avatarInitials: 'MC',
    memberSince: 'March 2026',
    password: 'Password123' // Mock initial password
  });
  
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('taskflow_is_logged_in', true);

  // Initial seed tasks
  const getSeedTasks = () => [
    {
      id: 'task-1',
      title: 'Fix mobile nav overflow bug',
      description: 'Menu clips behind the main header on mobile viewports.',
      priority: 'High',
      category: 'Dev',
      dueDate: getRelativeDate(-3),
      status: 'In Progress',
      completed: false,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-2',
      title: 'Finalize Q3 launch checklist',
      description: 'Confirm owners for each task and update timeline in spreadsheet.',
      priority: 'High',
      category: 'Work',
      dueDate: getRelativeDate(-1),
      status: 'In Progress',
      completed: false,
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-3',
      title: 'Reply to Priya about API contract',
      description: 'She needs the revised endpoints list for the user onboarding flow.',
      priority: 'High',
      category: 'Work',
      dueDate: getRelativeDate(0),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-4',
      title: 'Review pull request #142',
      description: 'Auth middleware refactoring and token validation fixes.',
      priority: 'Medium',
      category: 'Dev',
      dueDate: getRelativeDate(0),
      status: 'In Progress',
      completed: false,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-5',
      title: 'Write onboarding email draft',
      description: 'Welcome sequence, setup checklist, and getting started links.',
      priority: 'Medium',
      category: 'Work',
      dueDate: getRelativeDate(0),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-6',
      title: 'Prep slides for team sync',
      description: 'Three slides max covering last sprint achievements and current roadblocks.',
      priority: 'Medium',
      category: 'Work',
      dueDate: getRelativeDate(1),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-7',
      title: 'Renew gym membership',
      description: 'Check corporate discount eligibility before renewing online.',
      priority: 'Low',
      category: 'Personal',
      dueDate: getRelativeDate(2),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-8',
      title: 'Draft design-review agenda',
      description: 'Include Figma links for dashboard v2 components and empty state views.',
      priority: 'Low',
      category: 'Design',
      dueDate: getRelativeDate(3),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now()).toISOString(),
    },
    {
      id: 'task-9',
      title: 'Sketch empty-state illustrations',
      description: 'Rough sketches for no-tasks, no-notifications, and search-empty states.',
      priority: 'Low',
      category: 'Design',
      dueDate: getRelativeDate(4),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now()).toISOString(),
    },
    {
      id: 'task-10',
      title: 'Pay quarterly estimated taxes',
      description: 'Consult accountant and file through the government online tax portal.',
      priority: 'Low',
      category: 'Personal',
      dueDate: getRelativeDate(6),
      status: 'To Do',
      completed: false,
      createdAt: new Date(Date.now()).toISOString(),
    },
    {
      id: 'task-11',
      title: 'Book dentist appointment',
      description: 'Dr. Alvarez, any weekday afternoon after 3 PM works best.',
      priority: 'Low',
      category: 'Personal',
      dueDate: getRelativeDate(0),
      status: 'Done',
      completed: true,
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'task-12',
      title: 'Update dependency lockfile',
      description: 'Bump minor versions, run unit tests, and resolve security advisories.',
      priority: 'Low',
      category: 'Dev',
      dueDate: getRelativeDate(5),
      status: 'Done',
      completed: true,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    }
  ];

  // Tasks state
  const [tasks, setTasks] = useLocalStorage('taskflow_tasks', []);

  // Set seed tasks on first launch
  useEffect(() => {
    if (tasks.length === 0) {
      setTasks(getSeedTasks());
    }
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Task Actions
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      completed: taskData.status === 'Done',
      ...taskData,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (updatedTask) => {
    setTasks(prev => prev.map(task => {
      if (task.id === updatedTask.id) {
        // If status changes to/from Done, adjust completed flag
        const completed = updatedTask.status === 'Done';
        return { ...task, ...updatedTask, completed };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const nextCompleted = !task.completed;
        const nextStatus = nextCompleted ? 'Done' : 'To Do';
        return { ...task, completed: nextCompleted, status: nextStatus };
      }
      return task;
    }));
  };

  const updatePreferences = (newPrefs) => {
    setPreferences(prev => ({ ...prev, ...newPrefs }));
  };

  const updateProfile = (name, email) => {
    setUser(prev => {
      const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
      return { ...prev, name, email, avatarInitials: initials || 'MC' };
    });
  };

  const changePassword = (currentPassword, newPassword) => {
    if (user.password === currentPassword) {
      setUser(prev => ({ ...prev, password: newPassword }));
      return { success: true };
    }
    return { success: false, error: 'Current password does not match' };
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const login = (email, password) => {
    // Simple login simulation
    if (email === user.email && password === user.password) {
      setIsLoggedIn(true);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials. Hint: use default email and password.' };
  };

  const deleteAccount = () => {
    // Clear localStorage for this app
    window.localStorage.removeItem('taskflow_tasks');
    window.localStorage.removeItem('taskflow_theme');
    window.localStorage.removeItem('taskflow_preferences');
    window.localStorage.removeItem('taskflow_user');
    window.localStorage.removeItem('taskflow_is_logged_in');
    
    // Reset internal state
    setTasks([]);
    setTheme('light');
    setPreferences({
      defaultView: 'List',
      weekStartsOn: 'Monday',
      emailReminders: true,
    });
    setUser({
      name: 'Maya Chen',
      email: 'maya.chen@example.com',
      plan: 'Free plan',
      avatarInitials: 'MC',
      memberSince: 'March 2026',
      password: 'Password123'
    });
    setIsLoggedIn(false);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        theme,
        setTheme,
        preferences,
        updatePreferences,
        user,
        updateProfile,
        changePassword,
        isLoggedIn,
        login,
        logout,
        deleteAccount,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

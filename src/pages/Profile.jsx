import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import PasswordModal from '../components/PasswordModal';
import EditProfileModal from '../components/EditProfileModal';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Profile() {
  const { 
    user, 
    theme, 
    setTheme, 
    preferences, 
    updatePreferences, 
    logout, 
    deleteAccount 
  } = useTasks();

  // Modal open states
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  
  // Confirmation dialogues
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isDeleteAccountConfirmOpen, setIsDeleteAccountConfirmOpen] = useState(false);

  const handleThemeChange = (selectedTheme) => {
    setTheme(selectedTheme);
  };

  const handlePrefChange = (key, value) => {
    updatePreferences({ [key]: value });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-200">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight font-sans">
        Profile & Settings
      </h1>

      {/* Profile Card Section */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold font-sans text-2xl border-2 border-indigo-100 dark:border-indigo-900/60 shadow-inner">
          {user.avatarInitials}
        </div>
        
        {/* Info */}
        <div className="flex-1 text-center sm:text-left space-y-1">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white font-sans">{user.name}</h2>
          <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">{user.email}</p>
          <p className="text-xs text-slate-400 dark:text-slate-600">Member since {user.memberSince}</p>
        </div>

        {/* Edit Action Button */}
        <button
          onClick={() => setIsEditProfileOpen(true)}
          className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold transition active:scale-95 duration-100"
        >
          Edit profile
        </button>
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider pl-1">
          Preferences
        </h3>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 space-y-6 shadow-sm">
          {/* Theme */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Theme</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Dark theme is coming to every screen</p>
            </div>
            
            {/* Segmented Control Switch */}
            <div className="bg-slate-100 dark:bg-slate-900/60 p-1 rounded-xl flex border border-slate-200/50 dark:border-slate-700/60 shadow-inner">
              <button
                onClick={() => handleThemeChange('light')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  theme === 'light'
                    ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => handleThemeChange('dark')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  theme === 'dark'
                    ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-700/50" />

          {/* Default View */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Default view</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">What opens when you click Tasks</p>
            </div>
            <select
              value={preferences.defaultView}
              onChange={(e) => handlePrefChange('defaultView', e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="List">List</option>
              <option value="Board">Board</option>
            </select>
          </div>

          <hr className="border-slate-100 dark:border-slate-700/50" />

          {/* Week Starts On */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Week starts on</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Affects date pickers and the calendar</p>
            </div>
            <select
              value={preferences.weekStartsOn}
              onChange={(e) => handlePrefChange('weekStartsOn', e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="Monday">Monday</option>
              <option value="Sunday">Sunday</option>
            </select>
          </div>

          <hr className="border-slate-100 dark:border-slate-700/50" />

          {/* Email Reminders */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Email reminders</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">A morning digest of what's due today</p>
            </div>
            
            {/* Toggle Switch */}
            <button
              onClick={() => handlePrefChange('emailReminders', !preferences.emailReminders)}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                preferences.emailReminders ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'
              }`}
              role="switch"
              aria-checked={preferences.emailReminders}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  preferences.emailReminders ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Account Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider pl-1">
          Account
        </h3>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 space-y-6 shadow-sm">
          {/* Change Password */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Change password</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Last changed 3 months ago</p>
            </div>
            <button
              onClick={() => setIsChangePasswordOpen(true)}
              className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold transition active:scale-95 duration-100"
            >
              Change
            </button>
          </div>

          <hr className="border-slate-100 dark:border-slate-700/50" />

          {/* Log Out */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Log out</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Signs you out on this device only</p>
            </div>
            <button
              onClick={() => setIsLogoutConfirmOpen(true)}
              className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold transition active:scale-95 duration-100"
            >
              Log out
            </button>
          </div>

          <hr className="border-slate-100 dark:border-slate-700/50" />

          {/* Delete Account */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-red-600 dark:text-red-400">Delete account</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Permanently removes your data — no undo</p>
            </div>
            <button
              onClick={() => setIsDeleteAccountConfirmOpen(true)}
              className="px-4 py-2 border border-red-200 hover:bg-red-50 text-red-600 dark:border-red-900/50 dark:hover:bg-red-950/20 dark:text-red-400 rounded-xl text-sm font-semibold transition active:scale-95 duration-100"
            >
              Delete...
            </button>
          </div>
        </div>
      </div>

      {/* Sub Modals */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
      />
      
      <PasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
      />

      {/* Confirm dialogues */}
      <ConfirmDialog
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={logout}
        title="Log out?"
        message="Are you sure you want to log out from this session?"
        confirmText="Log out"
        type="indigo"
      />

      <ConfirmDialog
        isOpen={isDeleteAccountConfirmOpen}
        onClose={() => setIsDeleteAccountConfirmOpen(false)}
        onConfirm={deleteAccount}
        title="Delete account?"
        message="All of your TaskFlow data will be permanently removed. This action is irreversible!"
        confirmText="Delete Account"
        type="danger"
      />
    </div>
  );
}

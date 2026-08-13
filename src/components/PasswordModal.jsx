import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function PasswordModal({ isOpen, onClose }) {
  const { changePassword } = useTasks();
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setErrors({});
      setSuccess(false);
    }
  }, [isOpen]);

  // Listen for Escape key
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
    const newErrors = {};

    if (!currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    if (!newPassword) {
      newErrors.newPassword = 'New password is required';
    }
    if (newPassword && newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = changePassword(currentPassword, newPassword);
    if (result.success) {
      setSuccess(true);
      setErrors({});
      // Auto close after 1.5 seconds
      setTimeout(() => {
        onClose();
      }, 1500);
    } else {
      setErrors({ currentPassword: result.error });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm transition-opacity" 
      />

      {/* Form Container */}
      <div className="relative bg-white dark:bg-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-100 dark:border-slate-700/60 z-10 animate-in fade-in zoom-in-95 duration-150">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 font-sans">
          Change Password
        </h3>

        {success ? (
          <div className="py-6 flex flex-col items-center justify-center text-center">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full mb-3 shadow-sm border border-emerald-100 dark:border-emerald-900/20">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Password updated successfully!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Current Password */}
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  if (errors.currentPassword) setErrors(prev => ({ ...prev, currentPassword: '' }));
                }}
                className={`w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900/65 border ${
                  errors.currentPassword ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'
                } rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition text-sm`}
              />
              {errors.currentPassword && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.currentPassword}</p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (errors.newPassword) setErrors(prev => ({ ...prev, newPassword: '' }));
                }}
                className={`w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900/65 border ${
                  errors.newPassword ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'
                } rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition text-sm`}
              />
              {errors.newPassword && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.newPassword}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
                }}
                className={`w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900/65 border ${
                  errors.confirmPassword ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'
                } rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition text-sm`}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-sm hover:shadow active:scale-95 duration-100 transition-all"
              >
                Change
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

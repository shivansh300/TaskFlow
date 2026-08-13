// Helper functions for date manipulations

export function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRelativeDate(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDate(dateStr) {
  if (!dateStr) return new Date();
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatLongDate(dateStr) {
  const date = parseLocalDate(dateStr);
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

export function getRelativeDateString(dateStr, completed = false) {
  if (!dateStr) return '';
  
  const todayStr = getTodayDateString();
  if (dateStr === todayStr) {
    return { text: 'Today', type: 'today' };
  }

  const today = parseLocalDate(todayStr);
  const target = parseLocalDate(dateStr);
  
  // Calculate difference in days
  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { text: 'Tomorrow', type: 'tomorrow' };
  }
  if (diffDays === -1) {
    return completed 
      ? { text: 'Yesterday', type: 'normal' }
      : { text: '1 day overdue', type: 'overdue' };
  }
  if (diffDays < -1) {
    return completed
      ? { text: target.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }), type: 'normal' }
      : { text: `${Math.abs(diffDays)} days overdue`, type: 'overdue' };
  }

  // Future dates (diffDays > 1)
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  return { 
    text: target.toLocaleDateString('en-US', options), 
    type: 'normal' 
  };
}

export function isOverdue(dateStr, completed = false) {
  if (!dateStr || completed) return false;
  const todayStr = getTodayDateString();
  return dateStr < todayStr;
}

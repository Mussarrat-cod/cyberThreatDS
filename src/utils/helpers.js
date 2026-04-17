// Format large numbers with K, M, B suffixes
export const formatNumber = (num) => {
  if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
  return num.toFixed(0);
};

// Format timestamp
export const formatTimestamp = (isoString) => {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
};

// Get color based on severity
export const getSeverityColor = (severity) => {
  const colors = {
    Low: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    Medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
    High: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
    Critical: 'text-red-400 bg-red-500/10 border-red-500/30',
  };
  return colors[severity] || colors.Low;
};

// Get color based on prediction
export const getPredictionColor = (prediction) => {
  const colors = {
    Benign: 'text-green-400 bg-green-500/10',
    Attack: 'text-red-400 bg-red-500/10',
    Suspicious: 'text-yellow-400 bg-yellow-500/10',
  };
  return colors[prediction] || 'text-gray-400 bg-gray-500/10';
};

// Get chart color
export const chartColors = {
  blue: '#00d9ff',
  pink: '#ff006e',
  purple: '#8338ec',
  green: '#06ffa5',
  yellow: '#ffbe0b',
  red: '#ff006e',
};

// Export data as CSV
export const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) {
    console.warn('No data to export');
    return;
  }

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => JSON.stringify(row[header])).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${Date.now()}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Filter logs by search term
export const filterLogs = (logs, searchTerm) => {
  if (!logs) return [];
  if (!searchTerm) return logs;
  const term = searchTerm.toLowerCase();
  return logs.filter(
    log =>
      log.sourceIp.toLowerCase().includes(term) ||
      log.destinationIp.toLowerCase().includes(term) ||
      log.protocol.toLowerCase().includes(term) ||
      log.prediction.toLowerCase().includes(term)
  );
};

// Constants
export const SEVERITY_LEVELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
};

export const PREDICTIONS = {
  BENIGN: 'Benign',
  ATTACK: 'Attack',
  SUSPICIOUS: 'Suspicious',
};

export const PROTOCOLS = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS'];

export const REFRESH_INTERVALS = {
  METRICS: 3000,
  LOGS: 3000,
  CHARTS: 5000,
  ALERTS: 3000,
  HEALTH: 30000,
};

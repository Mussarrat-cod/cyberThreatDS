import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { formatTimestamp, getPredictionColor, filterLogs } from '../utils/helpers';

export const TrafficMonitor = ({ logs = [], loading = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });

  const logsList = logs || [];
  
  const filteredLogs = useMemo(() => filterLogs(logsList, searchTerm), [logsList, searchTerm]);

  const sortedLogs = useMemo(() => {
    if (!filteredLogs) return [];
    
    const sorted = [...filteredLogs];
    sorted.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [filteredLogs, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return <div className="h-4 w-4" />;
    return sortConfig.direction === 'asc' ? (
      <ChevronUp size={16} />
    ) : (
      <ChevronDown size={16} />
    );
  };

  if (loading && (!logsList || !logsList.length)) {
    return (
      <div className="rounded-lg border border-cyan-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-dark-700 rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-cyan-500/20 bg-dark-800/50 backdrop-blur-md overflow-hidden">
      <div className="border-b border-cyan-500/20 p-4">
        <input
          type="text"
          placeholder="Search by IP, protocol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded bg-dark-700 px-4 py-2 text-sm text-white placeholder-gray-500 border border-dark-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700 bg-dark-900/50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('sourceIp')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Source IP</span>
                  <SortIcon column="sourceIp" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('destinationIp')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Destination IP</span>
                  <SortIcon column="destinationIp" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('protocol')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Protocol</span>
                  <SortIcon column="protocol" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('port')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Port</span>
                  <SortIcon column="port" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('prediction')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Prediction</span>
                  <SortIcon column="prediction" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleSort('confidence')}
                  className="flex items-center space-x-1 hover:text-cyan-400"
                >
                  <span>Confidence</span>
                  <SortIcon column="confidence" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">Time</th>
            </tr>
          </thead>
          <tbody>
            {sortedLogs.map((log, index) => (
              <tr
                key={log.id || index}
                className="border-b border-dark-700 transition-colors hover:bg-dark-700/50"
              >
                <td className="px-4 py-3 text-sm font-mono text-gray-300">{log.sourceIp}</td>
                <td className="px-4 py-3 text-sm font-mono text-gray-300">{log.destinationIp}</td>
                <td className="px-4 py-3 text-sm font-semibold text-cyan-400">{log.protocol}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{log.port}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`rounded px-2 py-1 text-xs font-semibold ${getPredictionColor(log.prediction)}`}>
                    {log.prediction}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-300">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-16 rounded-full bg-dark-600">
                      <div
                        className={`h-full rounded-full ${
                          log.confidence > 80 ? 'bg-red-500' : log.confidence > 50 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${log.confidence}%` }}
                      />
                    </div>
                    <span>{log.confidence}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{formatTimestamp(log.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedLogs.length === 0 && (
        <div className="p-8 text-center text-gray-400">
          No logs found
        </div>
      )}
    </div>
  );
};

export default TrafficMonitor;

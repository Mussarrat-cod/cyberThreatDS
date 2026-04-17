import { Shield, Activity } from 'lucide-react';
import { useHealthCheck } from '../hooks/useFetchData';

export const Header = () => {
  const status = useHealthCheck();

  const statusColors = {
    healthy: 'bg-green-500/20 text-green-400 border-green-500/30',
    unhealthy: 'bg-red-500/20 text-red-400 border-red-500/30',
    checking: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  };

  const statusDots = {
    healthy: '#06ffa5',
    unhealthy: '#ff006e',
    checking: '#ffbe0b',
  };

  return (
    <header className="border-b border-dark-700 bg-dark-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 p-2">
            <Shield size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">CIDS Dashboard</h1>
            <p className="text-sm text-gray-400">Cloud Intrusion Detection System</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 animate-pulse" viewBox="0 0 24 24" fill="none" stroke={statusDots[status]} strokeWidth="2">
                <circle cx="12" cy="12" r="1" fill={statusDots[status]} />
              </svg>
              <span className="text-sm text-gray-400">API Status:</span>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold border ${statusColors[status]}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>

          <div className="flex items-center space-x-2 text-gray-400 text-sm">
            <Activity size={16} className="text-cyan-400" />
            <span className="animate-pulse">Live</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

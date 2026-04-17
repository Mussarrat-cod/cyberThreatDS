import { AlertCircle, AlertTriangle, AlertOctagon } from 'lucide-react';
import { formatTimestamp, getSeverityColor } from '../utils/helpers';

const getSeverityIcon = (severity) => {
  switch (severity) {
    case 'Low':
      return <AlertCircle size={18} />;
    case 'Medium':
    case 'High':
      return <AlertTriangle size={18} />;
    case 'Critical':
      return <AlertOctagon size={18} />;
    default:
      return <AlertCircle size={18} />;
  }
};

export const AlertsPanel = ({ alerts = [], loading = false }) => {
  const alertsList = alerts || [];
  
  if (loading && !alertsList.length) {
    return (
      <div className="rounded-lg border border-red-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
        <div className="animate-pulse space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 bg-dark-700 rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-red-500/20 bg-dark-800/50 backdrop-blur-md overflow-hidden flex flex-col">
      <div className="border-b border-red-500/20 px-6 py-4">
        <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
          <AlertCircle size={20} className="text-red-400" />
          <span>Latest Alerts</span>
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-dark-700">
        {alertsList.map((alert, index) => (
          <div
            key={alert.id || index}
            className={`border-l-4 p-4 transition-all hover:bg-dark-700/50 ${
              alert.severity === 'Critical'
                ? 'border-red-500'
                : alert.severity === 'High'
                ? 'border-orange-500'
                : alert.severity === 'Medium'
                ? 'border-yellow-500'
                : 'border-blue-500'
            }`}
          >
            <div className="flex items-start justify-between space-x-3">
              <div className="flex items-start space-x-3 flex-1">
                <div className={getSeverityColor(alert.severity)}>
                  {getSeverityIcon(alert.severity)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{alert.message}</p>
                  <div className="mt-1 flex items-center space-x-2 text-xs text-gray-500">
                    <span>{alert.sourceIp}</span>
                    <span>•</span>
                    <span>{formatTimestamp(alert.timestamp)}</span>
                  </div>
                </div>
              </div>
              <span className={`rounded px-2 py-1 text-xs font-semibold whitespace-nowrap ${getSeverityColor(alert.severity)}`}>
                {alert.severity}
              </span>
            </div>
          </div>
        ))}
      </div>

      {alertsList.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <p>No alerts at the moment</p>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;

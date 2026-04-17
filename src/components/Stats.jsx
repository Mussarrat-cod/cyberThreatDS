import { Globe, AlertTriangle, Check, Activity } from 'lucide-react';

const iconMap = {
  globe: Globe,
  alert: AlertTriangle,
  check: Check,
  activity: Activity,
};

export const Stats = ({ title, value, icon, color = 'blue', loading = false }) => {
  const Icon = iconMap[icon];

  const colorClasses = {
    blue: 'border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-cyan-500/0',
    red: 'border-red-500/30 bg-gradient-to-br from-red-500/5 to-red-500/0',
    green: 'border-green-500/30 bg-gradient-to-br from-green-500/5 to-green-500/0',
    yellow: 'border-yellow-500/30 bg-gradient-to-br from-yellow-500/5 to-yellow-500/0',
  };

  const iconColors = {
    blue: 'text-cyan-400',
    red: 'text-red-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400',
  };

  if (loading) {
    return (
      <div className={`relative overflow-hidden rounded-lg border ${colorClasses[color]} p-6 backdrop-blur-md`}>
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-24 bg-dark-700 rounded" />
          <div className="h-8 w-16 bg-dark-700 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-lg border ${colorClasses[color]} p-6 backdrop-blur-md transition-all hover:border-opacity-100 hover:shadow-lg`}>
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <div className="mt-2">
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
        </div>

        {Icon && (
          <div className={`rounded-lg p-3 ${iconColors[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Stats;

export const MetricCard = ({ title, value, icon: Icon, color = 'blue', suffix = '' }) => {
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

  return (
    <div className={`relative overflow-hidden rounded-lg border ${colorClasses[color]} p-6 backdrop-blur-md transition-all hover:border-opacity-100 hover:shadow-lg hover:shadow-${color}-500/20`}>
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100" />
      
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <div className="mt-2 flex items-baseline space-x-1">
            <p className="text-3xl font-bold text-white">{value}</p>
            {suffix && <span className="text-gray-400">{suffix}</span>}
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

export default MetricCard;

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { chartColors } from '../utils/helpers';

export const ProtocolDistributionChart = ({ data = [], loading = false }) => {
  if (loading || !data || !data.length) {
    return (
      <div className="rounded-lg border border-yellow-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
        <div className="h-64 animate-pulse rounded bg-dark-700" />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-yellow-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
      <h3 className="mb-4 text-lg font-semibold text-white">Protocol Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="name" 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '8px',
            }}
            cursor={{ fill: 'rgba(0, 217, 255, 0.1)' }}
          />
          <Legend />
          <Bar 
            dataKey="value" 
            fill={chartColors.blue} 
            name="Count"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProtocolDistributionChart;

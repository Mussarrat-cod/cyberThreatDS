import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { chartColors } from '../utils/helpers';

export const AttacksOverTimeChart = ({ data = [], loading = false }) => {
  if (loading || !data || !data.length) {
    return (
      <div className="rounded-lg border border-purple-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
        <div className="h-64 animate-pulse rounded bg-dark-700" />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-purple-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
      <h3 className="mb-4 text-lg font-semibold text-white">Attacks Over Time (24 Hours)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="time" 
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
            cursor={{ stroke: chartColors.blue }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="attacks"
            stroke={chartColors.red}
            dot={{ fill: chartColors.red, r: 4 }}
            activeDot={{ r: 6 }}
            strokeWidth={2}
            name="Attacks"
          />
          <Line
            type="monotone"
            dataKey="benign"
            stroke={chartColors.green}
            dot={{ fill: chartColors.green, r: 4 }}
            activeDot={{ r: 6 }}
            strokeWidth={2}
            name="Benign"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttacksOverTimeChart;

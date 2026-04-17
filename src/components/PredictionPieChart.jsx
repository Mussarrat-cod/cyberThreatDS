import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#06ffa5', '#ff006e'];

export const PredictionPieChart = ({ data = [], loading = false }) => {
  if (loading || !data || !data.length) {
    return (
      <div className="rounded-lg border border-green-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
        <div className="h-64 animate-pulse rounded bg-dark-700" />
      </div>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-lg border border-green-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
      <h3 className="mb-4 text-lg font-semibold text-white">Benign vs Attack Ratio</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '8px',
            }}
            formatter={(value) => [value, 'Count']}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 flex justify-center space-x-8">
        {data.map((item, index) => (
          <div key={item.name} className="text-center">
            <div className="text-sm text-gray-400">{item.name}</div>
            <div className="text-lg font-semibold text-white">{item.value}</div>
            <div className="text-xs text-gray-500">
              {((item.value / total) * 100).toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PredictionPieChart;

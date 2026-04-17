import { Download, RefreshCw } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import TrafficMonitor from '../components/TrafficMonitor';
import AttacksOverTimeChart from '../components/AttacksOverTimeChart';
import PredictionPieChart from '../components/PredictionPieChart';
import ProtocolDistributionChart from '../components/ProtocolDistributionChart';
import AlertsPanel from '../components/AlertsPanel';
import { useMetrics, useLogs, useChartData, useProtocolData, usePieData, useAlerts } from '../hooks/useFetchData';
import { formatNumber, exportToCSV } from '../utils/helpers';
import Stats from '../components/Stats';

const Dashboard = () => {
  const { data: metrics, loading: metricsLoading, refetch: refetchMetrics } = useMetrics();
  const { data: logs, loading: logsLoading, refetch: refetchLogs } = useLogs(50);
  const { data: chartData, loading: chartLoading } = useChartData();
  const { data: protocolData, loading: protocolLoading } = useProtocolData();
  const { data: pieData, loading: pieLoading } = usePieData();
  const { data: alerts, loading: alertsLoading } = useAlerts();

  const handleRefresh = async () => {
    await Promise.all([refetchMetrics(), refetchLogs()]);
  };

  const handleExportLogs = () => {
    if (logs) {
      exportToCSV(logs, 'network-logs');
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 pt-6 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Refresh and Export Controls */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={handleRefresh}
            className="inline-flex items-center space-x-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400 hover:bg-cyan-500/20 transition-colors"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleExportLogs}
            className="inline-flex items-center space-x-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 hover:bg-green-500/20 transition-colors"
          >
            <Download size={16} />
            <span>Export Logs</span>
          </button>
        </div>

        {/* Metrics Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Stats
              title="Total Traffic"
              value={metrics ? formatNumber(metrics.totalTraffic) : '0'}
              icon="globe"
              color="blue"
              loading={metricsLoading}
            />
            <Stats
              title="Threats Detected"
              value={metrics ? metrics.threatsDetected : '0'}
              icon="alert"
              color="red"
              loading={metricsLoading}
            />
            <Stats
              title="Benign Requests"
              value={metrics ? formatNumber(metrics.benignRequests) : '0'}
              icon="check"
              color="green"
              loading={metricsLoading}
            />
            <Stats
              title="Anomaly Score"
              value={metrics ? `${metrics.anomalyScore}%` : '0%'}
              icon="activity"
              color="yellow"
              loading={metricsLoading}
            />
          </div>
        </section>

        {/* Charts Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Threat Analysis</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AttacksOverTimeChart data={chartData} loading={chartLoading} />
            </div>
            <PredictionPieChart data={pieData} loading={pieLoading} />
          </div>
        </section>

        {/* Protocol Distribution */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Protocol Analysis</h2>
          <ProtocolDistributionChart data={protocolData} loading={protocolLoading} />
        </section>

        {/* Alerts Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Security Alerts</h2>
          <AlertsPanel alerts={alerts} loading={alertsLoading} />
        </section>

        {/* Traffic Monitor Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Real-Time Traffic Monitor</h2>
          <TrafficMonitor logs={logs} loading={logsLoading} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;

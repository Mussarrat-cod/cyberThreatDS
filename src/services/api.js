import axios from 'axios';

// Get API base URL from environment variable or use default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Create axios instance with base URL
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
api.interceptors.request.use(
  (config) => {
    // Can add auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

// Mock data generators
export const generateMockMetrics = () => ({
  totalTraffic: Math.floor(Math.random() * 100000) + 50000,
  threatsDetected: Math.floor(Math.random() * 500) + 50,
  benignRequests: Math.floor(Math.random() * 100000) + 75000,
  anomalyScore: (Math.random() * 100).toFixed(2),
});

export const generateMockLogs = (count = 50) => {
  const protocols = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS'];
  const predictions = ['Benign', 'Attack', 'Suspicious'];
  const severities = ['Low', 'Medium', 'High', 'Critical'];

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    sourceIp: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
    destinationIp: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
    protocol: protocols[Math.floor(Math.random() * protocols.length)],
    port: Math.floor(Math.random() * 65535) + 1,
    prediction: predictions[Math.floor(Math.random() * predictions.length)],
    confidence: (Math.random() * 100).toFixed(2),
    timestamp: new Date(Date.now() - Math.random() * 300000).toISOString(),
    bytes: Math.floor(Math.random() * 10000),
  }));
};

export const generateMockChartData = () => {
  const hours = 24;
  const data = [];
  for (let i = 0; i < hours; i++) {
    data.push({
      time: `${i}:00`,
      attacks: Math.floor(Math.random() * 100),
      benign: Math.floor(Math.random() * 1000),
    });
  }
  return data;
};

export const generateMockProtocolData = () => [
  { name: 'TCP', value: Math.floor(Math.random() * 1000) + 500 },
  { name: 'UDP', value: Math.floor(Math.random() * 800) + 300 },
  { name: 'ICMP', value: Math.floor(Math.random() * 300) + 100 },
  { name: 'HTTP', value: Math.floor(Math.random() * 500) + 200 },
  { name: 'HTTPS', value: Math.floor(Math.random() * 600) + 300 },
];

export const generateMockPieData = () => {
  const benign = Math.floor(Math.random() * 5000) + 3000;
  const attack = Math.floor(Math.random() * 1000) + 100;
  return [
    { name: 'Benign', value: benign },
    { name: 'Attack', value: attack },
  ];
};

export const generateMockAlerts = () => {
  const severities = ['Low', 'Medium', 'High', 'Critical'];
  const alerts = [
    'Unusual traffic pattern detected',
    'SQL Injection attempt blocked',
    'DDoS attack detected',
    'Malicious payload identified',
    'Brute force attempt detected',
    'Port scanning detected',
    'Suspicious DNS query',
    'Unauthorized access attempt',
  ];

  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    message: alerts[i],
    severity: severities[Math.floor(Math.random() * severities.length)],
    timestamp: new Date(Date.now() - i * 60000).toISOString(),
    sourceIp: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
  }));
};

// API Service methods
export const cidsService = {
  // Fetch metrics
  async getMetrics() {
    try {
      const response = await api.get('/metrics');
      return response.data;
    } catch (error) {
      console.warn('Using mock metrics data');
      return generateMockMetrics();
    }
  },

  // Fetch logs
  async getLogs(limit = 50) {
    try {
      const response = await api.get(`/logs?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.warn('Using mock logs data');
      return generateMockLogs(limit);
    }
  },

  // Fetch chart data
  async getChartData() {
    try {
      const response = await api.get('/chart-data');
      return response.data;
    } catch (error) {
      console.warn('Using mock chart data');
      return generateMockChartData();
    }
  },

  // Fetch protocol distribution
  async getProtocolData() {
    try {
      const response = await api.get('/protocol-distribution');
      return response.data;
    } catch (error) {
      console.warn('Using mock protocol data');
      return generateMockProtocolData();
    }
  },

  // Fetch pie chart data
  async getPieData() {
    try {
      const response = await api.get('/predictions-summary');
      return response.data;
    } catch (error) {
      console.warn('Using mock pie data');
      return generateMockPieData();
    }
  },

  // Fetch alerts
  async getAlerts() {
    try {
      const response = await api.get('/alerts');
      return response.data;
    } catch (error) {
      console.warn('Using mock alerts data');
      return generateMockAlerts();
    }
  },

  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error.message);
      return { status: 'unavailable' };
    }
  },
};

export default api;

import { useState, useEffect, useCallback } from 'react';
import { cidsService } from '../services/api';

export const useFetchData = (fetchFunction, interval = 3000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    try {
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    fetch();
    const timer = setInterval(fetch, interval);

    return () => clearInterval(timer);
  }, [fetch, interval]);

  return { data, loading, error, refetch: fetch };
};

export const useMetrics = (interval = 3000) => {
  return useFetchData(() => cidsService.getMetrics(), interval);
};

export const useLogs = (limit = 50, interval = 3000) => {
  return useFetchData(() => cidsService.getLogs(limit), interval);
};

export const useChartData = (interval = 5000) => {
  return useFetchData(() => cidsService.getChartData(), interval);
};

export const useProtocolData = (interval = 5000) => {
  return useFetchData(() => cidsService.getProtocolData(), interval);
};

export const usePieData = (interval = 5000) => {
  return useFetchData(() => cidsService.getPieData(), interval);
};

export const useAlerts = (interval = 3000) => {
  return useFetchData(() => cidsService.getAlerts(), interval);
};

export const useHealthCheck = (interval = 30000) => {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const result = await cidsService.healthCheck();
        setStatus(result.status === 'ok' ? 'healthy' : 'unhealthy');
      } catch {
        setStatus('unhealthy');
      }
    };

    checkHealth();
    const timer = setInterval(checkHealth, interval);

    return () => clearInterval(timer);
  }, [interval]);

  return status;
};

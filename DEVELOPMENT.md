# Development Guide

## Adding New Components

### 1. Create a new component
Create `src/components/MyComponent.jsx`:

```jsx
export const MyComponent = ({ title, data }) => {
  return (
    <div className="rounded-lg border border-cyan-500/20 bg-dark-800/50 p-6 backdrop-blur-md">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {/* Your content */}
    </div>
  );
};

export default MyComponent;
```

### 2. Export from index
Add to `src/components/index.js`:
```js
export { default as MyComponent } from './MyComponent';
```

### 3. Use in Dashboard
```jsx
import { MyComponent } from '../components';

<MyComponent title="My Title" data={data} />
```

---

## Adding New API Endpoints

### 1. Add to service (src/services/api.js)

```js
// Mock data generator
export const generateMockXxx = () => {
  return { /* data */ };
};

// Add to cidsService
async getXxx() {
  try {
    const response = await api.get('/xxx');
    return response.data;
  } catch (error) {
    console.warn('Using mock xxx data');
    return generateMockXxx();
  }
},
```

### 2. Add custom hook (src/hooks/useFetchData.js)

```js
export const useXxx = (interval = 5000) => {
  return useFetchData(() => cidsService.getXxx(), interval);
};
```

### 3. Use in component
```jsx
const { data, loading, error } = useXxx();
```

---

## Adding New Utility Functions

Create `src/utils/myUtil.js`:

```js
export const myFunction = (param) => {
  // logic
  return result;
};

export const anotherFunction = (data) => {
  // logic
  return transformed;
};
```

Use in components:
```jsx
import { myFunction } from '../utils/myUtil';

myFunction(param);
```

---

## Styling with Tailwind

### Color Classes
```jsx
// Text
<p className="text-white text-sm font-bold">Text</p>

// Background
<div className="bg-dark-800">Container</div>

// Border
<div className="border border-cyan-500/20">Container</div>

// Gradient
<div className="bg-gradient-to-br from-cyan-500/5 to-cyan-500/0">
  Gradient
</div>

// Hover
<div className="hover:bg-dark-700 transition-colors">Hover</div>
```

### Responsive
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns */}
</div>
```

### Custom Theme Colors (from tailwind.config.js)
```js
const colors = {
  cyberpunk: {
    blue: '#00d9ff',
    pink: '#ff006e',
    purple: '#8338ec',
    green: '#06ffa5',
    yellow: '#ffbe0b',
    red: '#ff006e',
  }
};
```

---

## Creating Charts

### Line Chart (Recharts)
```jsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

<LineChart data={data}>
  <CartesianGrid stroke="#334155" />
  <XAxis dataKey="time" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="value" stroke="#00d9ff" />
</LineChart>
```

### Pie Chart
```jsx
import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';

<PieChart>
  <Pie data={data} dataKey="value">
    {data.map((entry, i) => <Cell key={i} fill={colors[i]} />)}
  </Pie>
  <Tooltip />
  <Legend />
</PieChart>
```

### Bar Chart
```jsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

<BarChart data={data}>
  <CartesianGrid stroke="#334155" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Bar dataKey="value" fill="#00d9ff" />
</BarChart>
```

---

## Real-Time Updates with WebSocket

Replace polling with WebSocket:

### 1. Create WebSocket hook (src/hooks/useWebSocket.js)

```js
import { useState, useEffect } from 'react';

export const useWebSocket = (url) => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onopen = () => setStatus('connected');
    ws.onmessage = (event) => {
      setData(JSON.parse(event.data));
    };
    ws.onerror = () => setStatus('error');
    ws.onclose = () => setStatus('disconnected');

    return () => ws.close();
  }, [url]);

  return { data, status };
};
```

### 2. Use in component
```jsx
const { data, status } = useWebSocket('ws://localhost:8000/ws');
```

---

## Environment Variables

Add new variables to `.env` and `.env.example`:

```bash
# .env
VITE_MY_VARIABLE=value
VITE_DEBUG_MODE=true
```

Access in code:
```js
const myVar = import.meta.env.VITE_MY_VARIABLE;
```

---

## Error Handling

### In Components
```jsx
useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await api.get('/endpoint');
      setData(data);
    } catch (error) {
      console.error('Failed to fetch:', error);
      setError(error.message);
    }
  };

  fetchData();
}, []);

if (error) return <div className="text-red-400">Error: {error}</div>;
```

### In API Service
```js
api.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);
```

---

## Performance Optimization

### Code Splitting
```jsx
import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>
```

### Memoization
```jsx
import { memo, useMemo, useCallback } from 'react';

export const MyComponent = memo(({ data }) => {
  const filtered = useMemo(() => {
    return data.filter(item => item.active);
  }, [data]);

  return <div>{/* render */}</div>;
});
```

### Debounce Search
```jsx
const handleSearch = debounce((term) => {
  // search logic
}, 300);
```

---

## Testing

### Setup Jest (if needed)
```bash
npm install --save-dev jest @testing-library/react
```

### Test a component
```js
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

test('renders title', () => {
  render(<MyComponent title="Test" />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

---

## Building for Production

### 1. Optimize build
```bash
npm run build
```

### 2. Analyze bundle
```bash
npm install --save-dev vite-plugin-visualizer
```

### 3. Docker build
```bash
docker build -t cids-frontend .
```

### 4. Test Docker
```bash
docker run -p 3000:80 cids-frontend
```

---

## Debugging

### Browser DevTools
1. Open DevTools (F12)
2. Check Network tab for API calls
3. Check Console for errors
4. React DevTools extension

### API Mock Data
Check `api.js` for mock data generators:
```js
generateMockLogs()
generateMockChartData()
generateMockAlerts()
```

### Vite Debug
```js
console.log(import.meta.env);
```

---

## Common Patterns

### Fetching with Custom Hook
```jsx
const MyComponent = () => {
  const { data, loading, error } = useMyData();
  
  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage error={error} />;
  
  return <div>{/* render data */}</div>;
};
```

### Conditional Styling
```jsx
<div className={`
  rounded-lg border p-4
  ${isActive ? 'border-cyan-500 bg-cyan-500/10' : 'border-gray-500'}
`}>
  Content
</div>
```

### Responsive Layout
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

---

## Deployment Checklist

- [ ] Update `.env` with production API URL
- [ ] Run `npm run build`
- [ ] Test `npm run preview`
- [ ] Build Docker image: `docker build -t cids-frontend .`
- [ ] Push to registry
- [ ] Update docker-compose.yml
- [ ] Deploy: `docker-compose up -d`
- [ ] Verify health: `curl http://localhost:3000/health`

---

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Axios](https://axios-http.com)
- [Vite](https://vite.dev)
- [Docker](https://docs.docker.com)

---

Happy developing! 🚀

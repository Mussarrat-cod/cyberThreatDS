# Cloud Intrusion Detection System (CIDS) Dashboard

A production-ready, real-time cybersecurity monitoring dashboard for detecting and visualizing network threats. Built with React, Vite, Tailwind CSS, and fully containerized with Docker & Kubernetes support.

## Features

✅ **Real-Time Monitoring**
- Live traffic monitoring with auto-refresh (2-5 second polling)
- Real-time metrics updates
- API health status indicator

✅ **Security Visualization**
- Line chart: Attacks over time (24 hours)
- Pie chart: Benign vs Attack ratio
- Bar chart: Protocol distribution (TCP/UDP/ICMP/HTTP/HTTPS)

✅ **Dashboard Metrics**
- Total Traffic volume
- Threats Detected count
- Benign Requests count
- Anomaly Score (live)

✅ **Traffic Monitor Table**
- Source/Destination IPs
- Protocol and Port information
- Prediction (Benign/Attack/Suspicious)
- Confidence score with visual indicator
- Search and filter by IP/Protocol
- Sortable columns
- Timestamp tracking

✅ **Alerts Panel**
- Latest detected attacks
- Severity levels (Low/Medium/High/Critical)
- Source IP tracking
- Timestamp logging

✅ **Production Ready**
- Dark cybersecurity theme
- Responsive design
- Smooth animations and transitions
- Multi-stage Docker build
- Nginx reverse proxy with SPA routing
- API proxy support
- Health checks
- Security headers
- Gzip compression

✅ **Bonus Features**
- CSV export for logs
- Real-time WebSocket support (prepared)
- Mock data generation (fallback)
- Environment variable configuration
- Kubernetes ready
- Loading skeleton UI

## Tech Stack

- **Frontend**: React 19.2.4
- **Build Tool**: Vite 8.0.4
- **Styling**: Tailwind CSS 3.3.6
- **Charts**: Recharts 2.10.0
- **HTTP Client**: Axios 1.6.0
- **Icons**: Lucide React
- **Container**: Docker (multi-stage)
- **Web Server**: Nginx Alpine
- **Orchestration**: Docker Compose, Kubernetes Ready

## Project Structure

```
.
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header.jsx
│   │   ├── MetricCard.jsx
│   │   ├── Stats.jsx
│   │   ├── TrafficMonitor.jsx
│   │   ├── AttacksOverTimeChart.jsx
│   │   ├── PredictionPieChart.jsx
│   │   ├── ProtocolDistributionChart.jsx
│   │   └── AlertsPanel.jsx
│   ├── pages/               # Page components
│   │   └── Dashboard.jsx
│   ├── services/            # API and data services
│   │   └── api.js
│   ├── hooks/               # Custom React hooks
│   │   └── useFetchData.js
│   ├── utils/               # Utility functions
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/                  # Static assets
├── Dockerfile              # Multi-stage Docker build
├── nginx.conf              # Nginx configuration
├── docker-compose.yml      # Docker Compose setup
├── .env                    # Environment variables
├── .env.example            # Environment template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies

## Installation

### Prerequisites

- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized deployment)
- npm or yarn

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **(Optional) Start backend API**:
   
   The dashboard uses mock data by default when the backend API is unavailable. To connect to a real backend:

   ```bash
   # Update .env file
   VITE_API_BASE_URL=http://localhost:8000/api
   
   # Start your FastAPI backend on port 8000
   # The dashboard will poll for real data
   ```

### Production Build

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Preview production build**:
   ```bash
   npm run preview
   ```

## Docker Deployment

### Build and Run

1. **Single container (frontend only)**:
   ```bash
   docker build -t cids-frontend:latest .
   docker run -p 3000:80 -e VITE_API_BASE_URL=http://your-api:8000/api cids-frontend:latest
   ```

2. **Full stack with Docker Compose**:
   ```bash
   # Start frontend + backend
   docker-compose up --build

   # Access the dashboard at http://localhost:3000
   ```

3. **Background mode**:
   ```bash
   docker-compose up -d
   ```

4. **View logs**:
   ```bash
   docker-compose logs -f frontend
   docker-compose logs -f backend
   ```

5. **Stop services**:
   ```bash
   docker-compose down
   ```

### Environment Variables

Create a `.env.production` file for production deployment:

```bash
# Production API URL (e.g., from Docker service, Kubernetes service, or external API)
VITE_API_BASE_URL=http://ids-backend:8000/api
```

## Kubernetes Deployment

The application is Kubernetes-ready. All URLs use service names (e.g., `ids-backend`) instead of hardcoded IPs.

### Create Kubernetes manifests

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cids-frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: cids-frontend
  template:
    metadata:
      labels:
        app: cids-frontend
    spec:
      containers:
      - name: cids-frontend
        image: cids-frontend:latest
        ports:
        - containerPort: 80
        env:
        - name: VITE_API_BASE_URL
          value: "http://ids-backend:8000/api"
        livenessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 10
          periodSeconds: 30
        readinessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 5
          periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: cids-frontend
spec:
  selector:
    app: cids-frontend
  ports:
  - protocol: TCP
    port: 80
    targetPort: 80
  type: LoadBalancer
```

### Deploy to Kubernetes

```bash
kubectl apply -f k8s-deployment.yaml

# Check status
kubectl get pods
kubectl get svc

# View logs
kubectl logs -f deployment/cids-frontend
```

## API Endpoints

The dashboard polls the following endpoints (with mock data fallback):

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/metrics` | GET | Fetch dashboard metrics |
| `/api/logs` | GET | Fetch network logs |
| `/api/chart-data` | GET | Fetch time-series attack data |
| `/api/protocol-distribution` | GET | Fetch protocol stats |
| `/api/predictions-summary` | GET | Fetch benign/attack ratio |
| `/api/alerts` | GET | Fetch security alerts |
| `/api/health` | GET | Health check endpoint |

### Mock Data

When the API is unavailable, the dashboard automatically generates realistic mock data:
- Random IPs (IPv4 format)
- Random protocols (TCP, UDP, ICMP, HTTP, HTTPS)
- Realistic confidence scores (0-100%)
- Mock alerts with timestamps

## Configuration

### Tailwind CSS

Custom colors and animations are defined in `tailwind.config.js`:
- Dark cybersecurity theme colors
- Cyberpunk color palette (blue, pink, purple, green, yellow)
- Pulse and glow animations

### Environment Variables

| Variable | Example | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Backend API base URL |
| `VITE_DEV_MODE` | `true` | Development mode flag |

## Performance

- **Gzip Compression**: Enabled in Nginx
- **Asset Caching**: 1-year cache for static files
- **Code Splitting**: Vite automatically handles this
- **Lazy Loading**: Components can be lazy-loaded as needed
- **Real-time Updates**: 2-5 second polling intervals

## Security

- **CSP Headers**: Content Security Policy configured
- **XSS Protection**: X-XSS-Protection headers
- **Frame Options**: X-Frame-Options SAMEORIGIN
- **HTTPS Ready**: All configs support HTTPS
- **CORS**: NGINX proxy handles CORS

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### API Connection Issues

1. **Mock data is loading**: Check `VITE_API_BASE_URL` in browser console
2. **CORS errors**: Ensure backend has proper CORS headers
3. **Connection refused**: Verify backend is running and accessible

```bash
# Test API connectivity
curl http://localhost:8000/api/health
```

### Docker Issues

1. **Port already in use**:
   ```bash
   # Change port in docker-compose.yml
   ports:
     - "3001:80"  # Use port 3001 instead
   ```

2. **Image build fails**:
   ```bash
   # Clear Docker cache
   docker system prune -a
   docker-compose build --no-cache
   ```

### Nginx Issues

1. **Check Nginx logs**:
   ```bash
   docker exec cids-frontend nginx -t
   docker logs cids-frontend
   ```

## Development Tips

### Add a New Component

1. Create in `src/components/MyComponent.jsx`
2. Export as default
3. Import and use in `Dashboard` or `App`

### Add a New Hook

1. Create in `src/hooks/useMyHook.js`
2. Follow the pattern in `useFetchData.js`
3. Use with `const { data, loading, error } = useMyHook()`

### Add a New Utility

1. Create in `src/utils/myUtil.js`
2. Export functions
3. Import and use: `import { myFunction } from '../utils/myUtil'`

### Enable Real-Time Updates

Replace polling with WebSocket:

```javascript
// In useFetchData.js
const ws = new WebSocket('ws://your-backend:8000/ws');
ws.onmessage = (event) => {
  setData(JSON.parse(event.data));
};
```

## Performance Monitoring

Access Recharts in development mode to profile components:

```bash
npm run dev -- --profile
```

## Contributing

1. Clone the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Build Docker image
6. Submit pull request

## License

MIT

## Support

For issues and feature requests, please open a GitHub issue.

## Screenshots

### Dashboard Overview
- Real-time metrics with color-coded indicators
- Charts showing attack trends and protocol distribution
- Live traffic monitoring table
- Alerts panel with severity levels

### Features Highlighted
- Auto-refresh every 2-5 seconds
- Sort and filter traffic logs
- Export logs as CSV
- Health status indicator
- Responsive design for mobile/tablet

---

**Built for modern cybersecurity operations. Secure, scalable, and production-ready.**

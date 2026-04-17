# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Local Development (Mock Data)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:5173
```

Done! The dashboard will load with realistic mock data.

---

### Local Development (With Real Backend)

```bash
# 1. Update .env
VITE_API_BASE_URL=http://localhost:8000/api

# 2. Start your FastAPI backend (from ../backend)
# cd ../backend && python -m uvicorn main:app --reload

# 3. Install and start frontend
npm install
npm run dev

# 4. Open browser
# http://localhost:5173
```

---

### Docker (Full Stack)

```bash
# 1. Build and start
docker-compose up --build

# 2. Open browser
# http://localhost:3000

# 3. Stop
docker-compose down
```

---

### Docker (Frontend Only)

```bash
# 1. Build image
docker build -t cids-frontend .

# 2. Run container
docker run -p 3000:80 cids-frontend

# 3. Open browser
# http://localhost:3000
```

---

### Production Build

```bash
# 1. Build
npm run build

# 2. Preview
npm run preview

# 3. Deploy dist/ folder to your hosting
```

---

## 📊 What You'll See

1. **Header**: Live API status and health indicator
2. **Metrics Cards**: Total Traffic, Threats Detected, Benign Requests, Anomaly Score
3. **Charts**: 
   - Line chart (Attacks over 24 hours)
   - Pie chart (Benign vs Attack ratio)
   - Bar chart (Protocol distribution)
4. **Alerts Panel**: Latest security alerts with severity levels
5. **Traffic Monitor**: Real-time network logs with search/filter/sort

---

## 🔧 Environment Variables

| Variable | Dev Default | Docker Default |
|----------|-------------|----------------|
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | `http://ids-backend:8000/api` |

**For production**: Set to your actual backend URL

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component |
| `src/pages/Dashboard.jsx` | Dashboard layout |
| `src/components/` | Reusable UI components |
| `src/services/api.js` | API calls + mock data |
| `src/hooks/useFetchData.js` | Data fetching hooks |
| `Dockerfile` | Multi-stage Docker build |
| `nginx.conf` | Production Nginx config |
| `docker-compose.yml` | Local Docker Compose setup |

---

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
docker-compose down -v
# or
docker ps
docker kill <container_id>
```

**API not connecting?**
```bash
# Check if mock data is loading
# Dashboard should still work with mock data
# Update VITE_API_BASE_URL if backend URL is different
```

**Build fails?**
```bash
npm install
npm run build
```

---

## 📚 Learn More

- [React](https://react.dev)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Docker Docs](https://docs.docker.com)

---

**Questions?** Check the [full README.md](./README.md)

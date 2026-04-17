# Kubernetes Deployment Guide

## Overview

The CIDS Dashboard is fully Kubernetes-ready and can be deployed to any Kubernetes cluster (EKS, GKE, AKS, or on-premises).

---

## Prerequisites

- Kubernetes cluster (v1.20+)
- kubectl configured
- Docker image pushed to registry
- (Optional) Ingress controller (nginx-ingress)

---

## Quick Deploy

### 1. Build and Push Docker Image

```bash
# Build image
docker build -t myregistry/cids-frontend:v1.0 .

# Push to registry
docker push myregistry/cids-frontend:v1.0
```

### 2. Update image tag in k8s-deployment.yaml

```yaml
image: myregistry/cids-frontend:v1.0
imagePullPolicy: Always
```

### 3. Deploy to Kubernetes

```bash
# Create namespace and deploy
kubectl apply -f k8s-deployment.yaml

# Verify deployment
kubectl get pods -n cids
kubectl get svc -n cids
```

### 4. Access the dashboard

```bash
# Get LoadBalancer IP
kubectl get svc cids-frontend -n cids

# Access via IP:80 or use port-forward
kubectl port-forward -n cids svc/cids-frontend 3000:80
# http://localhost:3000
```

---

## What's Included

### Deployment
- 2 replicas (configurable)
- Rolling update strategy
- Resource requests/limits
- Health checks (liveness & readiness)
- Security context
- Anti-affinity rules

### Service
- LoadBalancer type
- Sticky sessions (ClientIP)
- Port 80 forwarding

### ConfigMap
- Environment variables
- VITE_API_BASE_URL configuration

### HorizontalPodAutoscaler (HPA)
- CPU: 70% threshold
- Memory: 80% threshold
- Min: 2 replicas
- Max: 5 replicas

### NetworkPolicy
- Restrict traffic from Ingress only
- Egress to backend service and DNS

### Ingress (Optional)
- SSL/TLS support
- Host-based routing
- Rewrite rules

### PodDisruptionBudget (PDB)
- Min availability: 1 pod
- Prevents cluster maintenance downtime

---

## Configuration

### Scale Replicas

```bash
# Edit deployment
kubectl set replicas deployment/cids-frontend -n cids --replicas=3

# Or patch
kubectl patch deployment cids-frontend -n cids -p '{"spec":{"replicas":3}}'
```

### Environment Variables

Edit the ConfigMap:

```bash
kubectl edit configmap cids-frontend-config -n cids
```

Set `VITE_API_BASE_URL`:
```yaml
data:
  VITE_API_BASE_URL: "http://ids-backend:8000/api"
```

### Resource Limits

Edit deployment and adjust:

```yaml
resources:
  requests:
    memory: "512Mi"    # Adjust as needed
    cpu: "200m"
  limits:
    memory: "1Gi"
    cpu: "1000m"
```

---

## Monitoring

### View Pod Logs

```bash
# Single pod
kubectl logs -n cids pod/cids-frontend-xxx

# All pods in deployment
kubectl logs -n cids deployment/cids-frontend

# Tail logs
kubectl logs -n cids deployment/cids-frontend -f
```

### Pod Status

```bash
# Describe pod
kubectl describe pod cids-frontend-xxx -n cids

# Check events
kubectl get events -n cids
```

### Check Health

```bash
# Get service endpoint
kubectl get svc cids-frontend -n cids

# Test health endpoint
curl http://<LOAD_BALANCER_IP>/health
```

---

## Ingress Setup (Optional)

### 1. Install Ingress Controller

```bash
# For NGINX Ingress
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/cloud/deploy.yaml
```

### 2. Uncomment Ingress in k8s-deployment.yaml

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: cids-frontend-ingress
  namespace: cids
  annotations:
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
...
```

### 3. Create TLS Certificate

```bash
# Install cert-manager (if not already installed)
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

# Create ClusterIssuer for Let's Encrypt
kubectl apply -f - <<EOF
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: admin@example.com
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF
```

### 4. Access via Domain

```bash
# Get Ingress IP
kubectl get ingress -n cids

# Update DNS to point to Ingress IP
# Access via https://cids.example.com
```

---

## SSL/TLS (HTTPS)

### Option 1: Let's Encrypt (Automated)

See Ingress section above.

### Option 2: Self-Signed Certificate

```bash
# Create certificate
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes

# Create secret
kubectl create secret tls cids-tls-cert \
  --cert=cert.pem \
  --key=key.pem \
  -n cids

# Update Ingress to use secret
```

---

## Troubleshooting

### Pods not starting

```bash
# Check events
kubectl describe pod <pod-name> -n cids

# Common issues:
# - Image not found: Wrong image path
# - CrashLoopBackOff: Health check failing
# - ImagePullBackOff: Registry credentials
```

### High memory usage

```bash
# Check resource usage
kubectl top pods -n cids

# Increase limits in deployment
kubectl set resources deployment cids-frontend \
  --limits=memory=1Gi,cpu=1000m \
  --requests=memory=512Mi,cpu=200m \
  -n cids
```

### connectivity issues

```bash
# Test Network Policy
kubectl exec -it <pod> -n cids -- sh

# Inside pod:
curl http://ids-backend:8000/api/health
```

### Port unavailable

```bash
# Use port-forward instead of LoadBalancer
kubectl port-forward -n cids svc/cids-frontend 3000:80

# Or change port in service
kubectl patch svc cids-frontend -n cids -p '{"spec":{"ports":[{"port":8080}]}}'
```

---

## Database & Backend Integration

### Connect to Backend Service

Assuming backend is deployed as `ids-backend` service:

```yaml
# Update ConfigMap
env:
  - name: VITE_API_BASE_URL
    value: "http://ids-backend:8000/api"
```

### Verify connectivity

```bash
# From pod
kubectl exec -it <frontend-pod> -n cids -- curl http://ids-backend:8000/api/health
```

---

## Backup & Recovery

### Backup Deployment

```bash
# Export deployment
kubectl get deployment cids-frontend -n cids -o yaml > cids-frontend-backup.yaml

# Export all CIDS resources
kubectl get all -n cids -o yaml > cids-namespace-backup.yaml
```

### Restore Deployment

```bash
# Restore from backup
kubectl apply -f cids-frontend-backup.yaml
```

---

## Cleanup

### Delete Deployment

```bash
# Delete specific deployment
kubectl delete deployment cids-frontend -n cids

# Delete entire namespace
kubectl delete namespace cids
```

---

## Advanced Configurations

### Multi-Region Deployment

Create separate deployments for each region:

```bash
kubectl apply -f k8s-deployment.yaml --namespace=cids-us-west
kubectl apply -f k8s-deployment.yaml --namespace=cids-eu
```

### Blue-Green Deployment

Deploy new version alongside current:

```bash
# Create new deployment (blue-v2)
kubectl set image deployment/cids-frontend-v2 \
  cids-frontend=myregistry/cids-frontend:v2.0 \
  -n cids

# Switch traffic to v2
kubectl patch service cids-frontend -n cids -p '{"spec":{"selector":{"version":"v2"}}}'
```

### Canary Deployment

Use Istio or Flagger for canary deployments.

---

## Performance Tuning

### Increase HPA thresholds for faster scaling

```yaml
metrics:
- type: Resource
  resource:
    name: cpu
    target:
      type: Utilization
      averageUtilization: 50  # Scale at 50% CPU
```

### Adjust pod disruption budget

```yaml
spec:
  minAvailable: 2  # Keep at least 2 pods running
```

---

## Security Best Practices

✅ Run as non-root user (uid: 101)
✅ Read-only root filesystem
✅ Drop all Linux capabilities
✅ Network policies restrict traffic
✅ Resource limits prevent DoS
✅ Health checks ensure availability
✅ Pod anti-affinity for resilience

---

## Useful Commands

```bash
# Core commands
kubectl apply -f k8s-deployment.yaml
kubectl delete -f k8s-deployment.yaml
kubectl get pods -n cids
kubectl describe pod <pod-name> -n cids
kubectl logs deployment/cids-frontend -n cids -f

# Scaling
kubectl scale deployment cids-frontend --replicas=5 -n cids
kubectl autoscale deployment cids-frontend --min=2 --max=5 -n cids

# Debugging
kubectl exec -it <pod> -n cids -- sh
kubectl port-forward svc/cids-frontend 3000:80 -n cids
kubectl top nodes
kubectl top pods -n cids

# Maintenance
kubectl drain <node>
kubectl uncordon <node>
kubectl cordon <node>

# Cleanup
kubectl delete namespace cids
kubectl prune images
```

---

## Documentation

For more Kubernetes info:
- [Kubernetes Docs](https://kubernetes.io/docs/)
- [kubectl Reference](https://kubernetes.io/docs/reference/kubectl/)
- [Best Practices](https://kubernetes.io/docs/concepts/configuration/overview/)

---

**Your CIDS Dashboard is production-grade and ready for enterprise Kubernetes deployments!** 🚀

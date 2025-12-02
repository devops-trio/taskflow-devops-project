# Monitoring Plan for TaskFlow

We will use:

- *Prometheus* to scrape metrics from:
  - Kubernetes cluster (nodes, pods)
  - TaskFlow backend (HTTP metrics later)
- *Grafana* for dashboards:
  - API latency and error rate
  - CPU and memory usage
  - Pod restarts and health

High-level steps:
1. Deploy Prometheus and Grafana in the Kubernetes cluster.
2. Configure Prometheus scrape configs for:
   - Node exporter
   - Kubernetes API
   - TaskFlow backend service
3. Create Grafana dashboards for:
   - Infrastructure metrics
   - Application metrics
4. Configure alerts (email/Slack) for:
   - High error rate
   - High CPU/memory
   - Pod crash loops

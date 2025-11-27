# TaskFlow – High Level Architecture

TaskFlow is a simple task management application built to practice real-world DevOps.

## Components

- **Frontend**
  - React single-page application
  - Talks to backend via REST APIs

- **Backend**
  - Node.js + Express
  - Exposes REST endpoints for:
    - Creating tasks
    - Listing tasks
    - Updating task status
  - Connects to PostgreSQL database

- **Database**
  - PostgreSQL
  - Initially local / Docker
  - Later moved to AWS RDS in cloud environment

## Deployment Overview

1. **Local development**
   - Run frontend and backend with Node
   - Use local Postgres or Docker container

2. **Containerization**
   - Backend and frontend packaged as Docker images
   - Images pushed to container registry

3. **Kubernetes**
   - Deployed to Kubernetes cluster (EKS)
   - Separate Deployments and Services for frontend and backend
   - Ingress exposes HTTP/HTTPS to users

4. **Infrastructure as Code**
   - Terraform used to create:
     - VPC, subnets, security groups
     - EKS cluster
     - RDS PostgreSQL instance

5. **CI/CD**
   - GitHub Actions pipeline:
     - On push / PR
     - Build & test
     - Build Docker images
     - Push to registry
     - Deploy to Kubernetes

6. **Monitoring**
   - Prometheus collects metrics from cluster and app
   - Grafana dashboards show health and performance


# EcoCampus Cloud – Smart Campus Resource Management Platform

## 1. Project Overview

EcoCampus Cloud is a cloud-native Smart Campus Resource Management Platform designed to monitor and manage campus energy consumption, air quality, facility bookings, and maintenance requests.

The platform uses a microservices architecture with containerization, Kubernetes orchestration, infrastructure as code, automated operations, and centralized monitoring.

The project is being developed and verified locally before the proposed Azure deployment. Azure resource creation and deployment are subject to manager approval.

## 2. Project Objectives

- Monitor campus energy consumption and readings.
- Monitor air quality and environmental conditions.
- Manage campus facility bookings.
- Create and manage maintenance support tickets.
- Deploy independent application services using Docker and Kubernetes.
- Provide persistent database storage.
- Automate infrastructure and operational tasks.
- Monitor application and cluster health.
- Prepare for deployment to Microsoft Azure.

## 3. Application Modules

| Module | Description | Backend Port |
|---|---|---:|
| Dashboard | Campus resource overview | — |
| Energy Management | Energy readings and management | 8001 |
| Air Quality | Environmental readings and monitoring | 8002 |
| Facility Booking | Facility booking management | 8003 |
| Maintenance Tickets | Maintenance request management | 8003 |

### Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Recharts

**Backend**
- Python
- FastAPI
- SQLAlchemy
- SQLite

**DevOps and Infrastructure**
- Docker
- Docker Compose
- Kubernetes
- Helm
- Traefik Ingress
- Terraform
- Ansible
- Azure Pipelines

**Monitoring**
- Prometheus
- Grafana
- Kubernetes Metrics Server

**Cloud Platform (planned deployment)**
- Microsoft Azure
- Azure Kubernetes Service (AKS)
- Azure Container Registry (ACR)
- Azure SQL
- Azure Blob Storage
- Microsoft Entra ID

## 4. Architecture Overview

The platform consists of a React frontend and three independent FastAPI backend services.

```mermaid
flowchart TB
    U[Campus User] --> F[React Frontend]
    F --> T[Traefik Ingress]

    T --> E[Energy Service]
    T --> A[Air Quality Service]
    T --> B[Booking and Ticketing Service]

    E --> ED[(Energy SQLite Database)]
    A --> AD[(Air Quality SQLite Database)]
    B --> BD[(Booking SQLite Database)]

    subgraph Kubernetes Cluster
        T
        E
        A
        B
        ED
        AD
        BD
    end

    P[Prometheus] --> G[Grafana Dashboard]
    K[Metrics Server] --> H[Horizontal Pod Autoscalers]
    AN[Ansible Automation] --> K
```

## 5. Project Directory Structure

```text
EcoCampus-Cloud/
├── energy-service/
├── air-quality-service/
├── booking-service/
├── frontend/
├── frontend - dashboard/
├── docker-compose.yml
├── kubernetes/
│   ├── namespace.yaml
│   ├── ingress.yaml
│   ├── energy/
│   ├── air-quality/
│   ├── booking/
│   └── frontend/
├── helm/
│   └── ecocampus/
├── terraform/
│   └── environments/
│       └── dev/
├── ansible/
│   ├── playbooks/
│   ├── backups/
│   └── restore-test/
├── azure-pipelines.yml
├── prometheus-values.yaml
├── grafana-values.yaml
├── metrics-server.yaml
├── traefik-local-values.yaml
└── README.md
```

## 6. Running the Local Application

### Prerequisites

- Windows 11
- Docker Desktop with Kubernetes enabled
- Ubuntu 24.04 through WSL2
- Python 3.12
- Node.js 22
- npm
- kubectl
- Helm

### Local Application URL

The Kubernetes application is accessible through the Traefik port-forward:

`http://localhost:8082`

### Start Traefik Port Forwarding

Run in a separate VS Code PowerShell terminal:

```powershell
kubectl port-forward -n traefik service/traefik 8082:80
```

Keep this terminal open.

### API Endpoints

| Service | Endpoint |
|---|---|
| Energy readings | `/energy/readings` |
| Air Quality readings | `/air-quality/readings` |
| Facility bookings | `/facility/bookings` |
| Maintenance tickets | `/facility/tickets` |

Example:

```bash
curl http://localhost:8082/energy/readings
```

## 7. Docker Containerization

Four Docker images have been built locally:

- `ecocampus-energy:latest`
- `ecocampus-air-quality:latest`
- `ecocampus-booking:latest`
- `ecocampus-frontend:latest`

CI-tagged images have also been built locally.

Docker Compose provides a separate local application setup using four containers.

## 8. Kubernetes Orchestration

The application runs in the `ecocampus` namespace.

Implemented Kubernetes resources include:

- Deployments for all four application components.
- ClusterIP Services.
- Persistent Volume Claims for the three backend databases.
- Horizontal Pod Autoscalers.
- Traefik Ingress.
- Resource requests and limits.

The three backend services currently use SQLite and ReadWriteOnce persistent volumes.

**Important limitation:** Although HPA is configured with a maximum of three replicas, the backend services should remain at one replica while using their current SQLite storage design. Multi-replica operation requires migration to a suitable shared database architecture, such as Azure SQL.

## 9. Helm

A Helm chart is maintained at:

`helm/ecocampus/`

The chart includes templates for deployments, services, HPAs, ingress and persistent volume claims.

Validation performed:

- Helm lint.
- Helm template rendering.
- Chart packaging.

The chart has not been installed over the existing local workloads.

## 10. Monitoring and Observability

The local monitoring environment includes:

**Prometheus**
- Collects Kubernetes and application-related metrics exposed by configured targets.
- Scrapes monitoring targets.

**Grafana**
- Connected successfully to Prometheus.
- Contains an `EcoCampus Cloud Monitoring` dashboard.

Dashboard panels include:

1. EcoCampus CPU Usage (Cores).
2. EcoCampus Memory Usage (MiB).
3. EcoCampus Running Pods.
4. EcoCampus Pod Health.
5. EcoCampus Monitoring Target Availability.

**Metrics Server**
- Provides Kubernetes resource metrics.
- Supports HPA CPU utilization measurements.

Prometheus and Grafana currently use non-persistent storage configurations. Persistence and dashboard provisioning should be addressed for production.

## 11. Ansible Automation and Database Backup

Ansible is installed in Ubuntu 24.04 under WSL2.

Implemented playbooks:

- `ansible/playbooks/cluster-health.yml`
- `ansible/playbooks/database-backup.yml`

The cluster health playbook checks Kubernetes nodes and EcoCampus pod readiness.

The database backup playbook creates SQLite snapshots for:

- Energy database.
- Air Quality database.
- Booking database.

Backup files are stored under:

`ansible/backups/`

Database integrity checks and a file-level recovery drill using temporary copies were completed successfully. The live databases were not modified during the recovery drill.

## 12. CI/CD Pipeline

The Azure Pipelines definition is maintained in:

`azure-pipelines.yml`

Current pipeline stages:

**Validate**
- Install backend Python dependencies.
- Install frontend dependencies.
- Run frontend lint.
- Build frontend.

**DockerBuild**
- Build the Energy Docker image.
- Build the Air Quality Docker image.
- Build the Booking Docker image.
- Build the Frontend Docker image.

The pipeline YAML has been validated locally. Local frontend validation and Docker builds passed.

The pipeline has not yet been connected to or executed in an Azure DevOps project. Container registry publishing and deployment stages remain pending.

## 13. Terraform Infrastructure

Terraform configuration is maintained under:

`terraform/environments/dev/`

Current infrastructure definition includes:

- Azure Resource Group.
- Azure Virtual Network.

The Terraform configuration has passed:

- `terraform init`
- `terraform fmt`
- `terraform validate`
- `terraform plan`

The current plan contains two proposed Azure resources: one Resource Group and one Virtual Network.

**No Azure infrastructure has been created by Terraform.** Terraform apply and cloud deployment are intentionally deferred until manager approval.

## 14. Verification Results

The following local checks have been completed:

| Verification | Result |
|---|---|
| Frontend lint | Passed |
| Frontend production build | Passed |
| Backend Python syntax checks | Passed |
| Four local Docker CI builds | Passed |
| Kubernetes pod readiness | Passed |
| Persistent volume claims | Bound |
| HPA configuration | Active |
| Traefik routing | Passed |
| Four backend API endpoint checks | HTTP 200 |
| Prometheus data source connection | Passed |
| Grafana dashboard | Created |
| Ansible cluster health check | Passed |
| Database backup integrity | Passed |
| File-level recovery verification | Passed |
| Terraform validation and plan | Passed |
| Azure deployment | Pending approval |

## 15. Known Limitations and Production Considerations

Before production deployment:

- Migrate SQLite databases to a shared production database such as Azure SQL.
- Review HPA replica settings after database migration.
- Configure persistent monitoring storage.
- Review the local Metrics Server TLS workaround before using a production cluster.
- Configure Azure Container Registry and image publishing.
- Configure Azure identity, managed identities, RBAC and Key Vault.
- Complete Azure networking, security and policy configuration.
- Configure production ingress, DNS and TLS.
- Connect the Azure Pipelines project and configure deployment approvals.
- Perform production backup and restore testing.

## 16. Proposed Azure Deployment Plan

Azure deployment will proceed only after manager approval.

The proposed deployment sequence is:

1. Review project documentation and architecture.
2. Obtain manager approval.
3. Provision approved infrastructure using Terraform.
4. Configure Azure networking and identity.
5. Create Azure Container Registry.
6. Build and publish application images.
7. Configure AKS and application deployment.
8. Migrate application databases to Azure SQL.
9. Configure storage, monitoring and security.
10. Run application, backup and recovery validation.

## 17. Project Status

**Project:** EcoCampus Cloud – Smart Campus Resource Management Platform

**Current phase:** Local implementation, validation and documentation.

The application, local Kubernetes environment, monitoring stack, backup automation and infrastructure configuration have been implemented and locally verified to the extent described above.

The next deliverables are final project documentation, architecture presentation and manager review.

Azure deployment remains pending manager approval.

---

**Project:** EcoCampus Cloud
**Documentation:** Technical Project README
**Environment:** Local development and validation
**Cloud deployment:** Pending approval
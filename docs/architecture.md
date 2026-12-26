# EcoCampus Cloud – System Architecture

## 1. Architecture Overview

EcoCampus Cloud follows a microservices architecture. The frontend communicates with three independent backend services through a Kubernetes Ingress controller.

The current implementation runs locally on Docker Desktop Kubernetes. The Azure architecture described later is the proposed target architecture and has not yet been deployed.

## 2. Local Application Architecture

```mermaid
flowchart TB
    User["Campus User"]
    Browser["Web Browser"]
    Frontend["React + TypeScript Frontend"]
    Ingress["Traefik Ingress Controller"]

    Energy["Energy Management API<br/>FastAPI :8001"]
    Air["Air Quality API<br/>FastAPI :8002"]
    Booking["Facility Booking and Tickets API<br/>FastAPI :8003"]

    EnergyDB[("Energy SQLite Database")]
    AirDB[("Air Quality SQLite Database")]
    BookingDB[("Booking SQLite Database")]

    User --> Browser
    Browser --> Frontend
    Frontend --> Ingress

    Ingress --> Energy
    Ingress --> Air
    Ingress --> Booking

    Energy --> EnergyDB
    Air --> AirDB
    Booking --> BookingDB
```

### Application components

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React, TypeScript | User interface and dashboard |
| Energy API | FastAPI | Energy readings |
| Air Quality API | FastAPI | Environmental readings |
| Booking API | FastAPI | Facility bookings and tickets |
| Database | SQLite | Local application data |
| Ingress | Traefik | HTTP routing |

## 3. Kubernetes Architecture

The local Kubernetes environment uses Docker Desktop Kubernetes.

Namespace: `ecocampus`

```mermaid
flowchart TB
    User["Browser"]
    Traefik["Traefik Ingress"]

    subgraph K8s["Docker Desktop Kubernetes"]
        subgraph NS["Namespace: ecocampus"]
            FE["Frontend Deployment"]
            ES["Energy Deployment"]
            AS["Air Quality Deployment"]
            BS["Booking Deployment"]

            FES["Frontend Service"]
            ESS["Energy Service"]
            ASS["Air Quality Service"]
            BSS["Booking Service"]

            EPVC[("Energy PVC")]
            APVC[("Air Quality PVC")]
            BPVC[("Booking PVC")]
        end
    end

    User --> Traefik
    Traefik --> FES
    Traefik --> ESS
    Traefik --> ASS
    Traefik --> BSS

    FES --> FE
    ESS --> ES
    ASS --> AS
    BSS --> BS

    ES --> EPVC
    AS --> APVC
    BS --> BPVC
```

### Kubernetes resources

- Four Deployments.
- Four ClusterIP Services.
- Three Persistent Volume Claims.
- Three Horizontal Pod Autoscalers.
- One Traefik Ingress.
- One application namespace.

Backend workloads currently use one replica each.

**Scaling consideration:** HPA configuration allows up to three replicas, but scale-out should remain disabled operationally until SQLite is replaced with a suitable shared database and storage design.

## 4. Monitoring Architecture

The local monitoring stack collects Kubernetes resource and application-related metrics.

```mermaid
flowchart TB
    Apps["EcoCampus Application Pods"]
    Metrics["Kubernetes Metrics Server"]
    Prom["Prometheus"]
    State["kube-state-metrics"]
    Grafana["Grafana Monitoring Dashboard"]
    HPA["Horizontal Pod Autoscalers"]

    Apps --> Prom
    State --> Prom
    Metrics --> HPA
    Prom --> Grafana
```

### Monitoring components

| Component | Responsibility |
|---|---|
| Metrics Server | Kubernetes CPU and memory metrics |
| Prometheus | Metrics collection and querying |
| kube-state-metrics | Kubernetes object state metrics |
| Grafana | Monitoring dashboards |
| HPA | CPU-based replica scaling decisions |

The Grafana dashboard includes CPU usage, memory usage, running pods, pod readiness and monitoring target availability.

## 5. Automation and Infrastructure

### Ansible

Ansible automates:
- Kubernetes cluster health checks.
- Database snapshot creation.
- Backup file collection.
- Operational verification.

### Terraform

Terraform defines the initial Azure infrastructure configuration:
- Resource Group.
- Virtual Network.

Terraform initialization, formatting, validation and planning have been completed. The current plan proposes two resources.

No Terraform apply has been performed.

### Azure Pipelines

The pipeline contains:
- Backend dependency installation.
- Frontend lint and build.
- Docker image builds.

Azure DevOps pipeline execution, image publishing and deployment stages remain pending.

## 6. Proposed Azure Target Architecture

The following is the planned cloud architecture, not the current deployed environment.

```mermaid
flowchart TB
    User["Campus Users"]
    DNS["Azure DNS"]
    Ingress["Azure Application Gateway or Approved Ingress"]

    ACR["Azure Container Registry"]
    AKS["Azure Kubernetes Service"]

    FE["React Frontend"]
    E["Energy Microservice"]
    A["Air Quality Microservice"]
    B["Booking and Ticketing Microservice"]

    SQL[("Azure SQL")]
    Blob[("Azure Blob Storage")]

    Identity["Microsoft Entra ID and Managed Identities"]
    Vault["Azure Key Vault"]
    Monitor["Azure Monitor and Log Analytics"]
    Pipeline["Azure Pipelines"]
    TF["Terraform"]

    User --> DNS
    DNS --> Ingress
    Ingress --> AKS

    ACR --> AKS
    AKS --> FE
    AKS --> E
    AKS --> A
    AKS --> B

    E --> SQL
    A --> SQL
    B --> SQL

    AKS --> Blob
    AKS --> Identity
    Identity --> Vault
    AKS --> Monitor

    Pipeline --> ACR
    Pipeline --> AKS
    TF --> AKS
```

### Proposed Azure services

| Azure service | Intended purpose |
|---|---|
| Azure Resource Group | Resource organization |
| Azure Virtual Network | Network isolation |
| Azure Kubernetes Service | Container orchestration |
| Azure Container Registry | Container image storage |
| Azure SQL | Shared relational database |
| Azure Blob Storage | Backup and object storage |
| Microsoft Entra ID | Identity and access management |
| Azure Key Vault | Secret management |
| Azure Monitor | Cloud monitoring |
| Log Analytics | Centralized logs |

The final cloud topology, network access, identity configuration and service selection will be confirmed during the approved deployment design.

## 7. Security and Reliability Considerations

- Use managed identities where supported.
- Store application secrets in Key Vault.
- Apply least-privilege RBAC.
- Restrict network access using network security controls.
- Use TLS for production ingress.
- Configure persistent storage and backup policies.
- Validate recovery procedures.
- Review monitoring retention and alerting.
- Avoid multi-replica SQLite deployments.
- Review local-only TLS workarounds before production use.

## 8. Current Architecture Status

| Area | Status |
|---|---|
| React frontend | Implemented and locally verified |
| Three FastAPI services | Implemented and locally verified |
| SQLite persistence | Implemented |
| Docker images | Built locally |
| Kubernetes | Running locally |
| Traefik Ingress | Running locally |
| Helm chart | Validated, not deployed |
| Prometheus and Grafana | Running locally |
| Ansible backup automation | Executed and verified |
| Terraform | Validated and planned |
| Azure infrastructure | Not deployed |
| Azure CI/CD deployment | Pending |

---

**Document:** EcoCampus Cloud System Architecture
**Environment:** Local Kubernetes and proposed Azure target
**Deployment approval:** Pending manager review
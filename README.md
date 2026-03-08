# 🇬🇭 Vuzima Pharmacy OS

> **Industrial-grade pharmacy management system engineered for healthcare infrastructure in emerging markets**

A distributed, enterprise-ready API backend for managing pharmaceutical inventory, supplier relationships, and staff operations across pharmacy networks. Built with modern DevOps practices, comprehensive error handling, and production-ready security protocols.

**Status:** Active Development | **Last Updated:** March 2026 | **Contributors:** Development Team

---

## 📋 Table of Contents

- [System Overview](#system-overview)
- [Core Features](#core-features)
- [Technology Architecture](#technology-architecture)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Configuration](#configuration)
- [Development Workflow](#development-workflow)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🎯 System Overview

Vuzima operates as a three-tier microservice architecture designed to handle complex pharmaceutical business logic:

### Problem Statement
Pharmacy operations in developing markets face fragmented inventory management, manual stock tracking, and limited visibility into supply chains. This creates:
- **Critical Stock Shortages** — Essential medications run out without warning
- **Expired Inventory Losses** — Untracked expiry dates lead to waste
- **Supplier Chaos** — Manual vendor management and pricing inconsistencies
- **Compliance Gaps** — No audit trail for regulatory requirements

### Our Solution
Vuzima provides:
- **Real-time Inventory Visibility** — Track every batch, expiry date, and stock level
- **Automated Supplier Management** — Centralized vendor database with pricing history
- **Role-based Access Control** — Admin and staff permissions with JWT authentication
- **Audit-ready Operations** — Complete stock movement logging (sales, returns, adjustments)
- **Scalable Architecture** — Redis caching and database-agnostic design

---

## ✨ Core Features

### 🔐 Authentication & Access Control
- **JWT-based Token System** — Stateless, scalable authentication
- **Role Hierarchy** — Admin (full control) and Staff (operational) roles
- **Secure Password Management** — bcryptjs hashing with salt rounds
- **Protected Endpoints** — All resource operations require valid authentication

### 💊 Drug Catalog Management
- **Master Drug Database** — Centralized registry of all pharmaceutical products
- **Generic & Brand Name Tracking** — Search by brand name or generic drug name
- **Dynamic Pricing** — Track cost price and selling price per medication
- **Supplier Relationships** — Link drugs to verified suppliers for procurement

### 📦 Inventory & Stock Control
- **Batch Tracking** — Monitor individual inventory batches by batch number
- **Expiry Management** — Automated alerts for expiring medications
- **Real-time Stock Levels** — Quantity-on-hand tracking per batch
- **Stock Movements** — Complete ledger of sales, returns, and adjustments
- **Audit Trail** — User-stamped records of every stock transaction

### 📊 Dashboard Analytics
- **Executive Summary** — High-level KPIs and operational metrics
- **Inventory Health** — Low stock warnings, expiry date proximity alerts
- **Transaction Reports** — Daily/weekly/monthly movement analytics

### ⚡ Performance & Reliability
- **Multi-layer Caching** — Redis integration for sub-millisecond data access
- **Database Optimization** — Indexed queries on frequently accessed fields
- **Connection Pooling** — Efficient database resource management
- **Health Checks** — Built-in service status monitoring

---

## 🏗️ Technology Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   CLIENT APPLICATIONS                    │
│        (Web Dashboard, Mobile Apps, POS Systems)        │
└────────────────── REST API Gateway ──────────────────────┘
                          ↓
┌─────────────────┬──────────────────┬────────────────────┐
│  Express.js API  │  Authentication  │  Request Security  │
│  (TypeScript)    │  Middleware      │  (Helmet, CORS)    │
└────────┬─────────┴──────────────────┴────────────────────┘
         ↓
    ┌────────────────────────────────┐
    │  Service Layer                 │
    │  • Auth Service                │
    │  • Inventory Service           │
    │  • Dashboard Service           │
    │  • Stock Movement Service      │
    └────────────────────────────────┘
         ↓
    ┌────────────────┬───────────────┐
    │  PostgreSQL    │   Redis       │
    │  Primary DB    │   Cache/Queue │
    │  (Persistence) │ (Performance) │
    └────────────────┴───────────────┘
```

### Stack Components

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Runtime** | Node.js + TypeScript | 25.3.5 | Type-safe backend runtime |
| **Framework** | Express.js | 5.2.1 | HTTP server & routing |
| **Database** | PostgreSQL | 15-Alpine | Multi-relational data persistence |
| **Cache** | Redis | 7-Alpine | Session & query result caching |
| **ORM** | Prisma | 5.22.0 | Type-safe database access |
| **Authentication** | JWT | 9.0.3 | Stateless user authorization |
| **Security** | Helmet | 8.1.0 | HTTP header hardening |
| **CORS** | cors | 2.8.6 | Cross-origin resource sharing |
| **Monitoring** | Morgan | 1.10.1 | HTTP request logging |

---

## 📁 Project Structure

```
vuzima-app/
├── docker-compose.yml          # Container orchestration (Postgres + Redis)
├── package.json                # Workspace configuration
│
└── api/                         # Backend API Service
    ├── package.json            # API dependencies
    ├── tsconfig.json           # TypeScript configuration
    ├── pnpm-lock.yaml          # Dependency lock file
    │
    ├── prisma/
    │   ├── schema.prisma       # Database schema definition
    │   └── migrations/         # Database version control
    │       ├── 20260308205417_init_users/ (User table init)
    │       └── 20260308222238_init_inventory/ (Inventory tables)
    │
    └── src/
        ├── server.ts           # Express app initialization
        ├── app.ts              # Route & middleware setup
        │
        ├── config/
        │   ├── db.ts          # PostgreSQL connection pool
        │   └── redis.ts       # Redis client configuration
        │
        ├── controllers/        # Business logic handlers
        │   ├── auth.controller.ts
        │   ├── inventory.controller.ts
        │   ├── stock.controller.ts
        │   └── dashboard.controller.ts
        │
        ├── middleware/
        │   └── auth.middleware.ts  # JWT token verification
        │
        └── routes/
            ├── auth.routes.ts       # Authentication endpoints
            ├── inventory.routes.ts  # Catalog & stock endpoints
            └── dashboard.routes.ts  # Analytics endpoints
```

### Layer Responsibilities

- **Controllers:** Request validation, business logic orchestration, response formatting
- **Middleware:** Cross-cutting concerns (auth, logging, security headers)
- **Routes:** HTTP method/path mapping to controller functions
- **Config:** Environment-based service initialization
- **Schema:** Database type definitions and migrations

---

## 🚀 Quick Start

### Prerequisites

Ensure your system has:
- **Node.js** v18+ (LTS recommended)
- **pnpm** v10.17.1+ (package manager)
- **Docker & Docker Compose** (for containerized services)
- **Git** (for version control)

### Installation Steps

**1. Clone the repository**
```bash
git clone https://github.com/your-org/vuzima-app.git
cd vuzima-app
```

**2. Install dependencies**
```bash
# Install root workspace dependencies
pnpm install

# Install API service dependencies
cd api
pnpm install
```

**3. Start Docker containers**
```bash
# From workspace root
docker-compose up -d

# Verify services are healthy
docker-compose ps
# Output: PostgreSQL and Redis should show "healthy" or "running"
```

**4. Configure environment variables**
```bash
# Create .env file in api/ directory
cd api
cp .env.example .env  # if provided, or create manually

# Required variables:
DATABASE_URL=postgresql://vuzima_admin:dev_password_123@localhost:5432/vuzima_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_super_secret_key_here_min_32_chars
PORT=4000
NODE_ENV=development
```

**5. Set up database**
```bash
# Apply Prisma migrations
pnpm prisma migrate deploy

# Optional: Seed initial data
pnpm prisma db seed  # if seed.ts exists
```

**6. Start development server**
```bash
pnpm dev

# Output should show:
# Server running on port 4000
# Connected to PostgreSQL
# Redis client ready
```

**7. Verify API is operational**
```bash
curl http://localhost:4000/
# Response: {"system":"Vuzima Pharmacy OS","status":"API is running",...}
```

---

## 📡 API Reference

### Base URL
```
http://localhost:4000/api
```

All endpoints (except health checks) require the `Authorization: Bearer {token}` header.

### Authentication Endpoints

#### Register Admin User
```
POST /auth/register
Content-Type: application/json

{
  "email": "admin@pharmacy.com",
  "password": "secure_password_123"
}

Response (201 Created):
{
  "id": 1,
  "email": "admin@pharmacy.com",
  "role": "admin",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "admin@pharmacy.com",
  "password": "secure_password_123"
}

Response (200 OK):
{
  "user": {
    "id": 1,
    "email": "admin@pharmacy.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### Get Current User Profile
```
GET /auth/me
Authorization: Bearer {token}

Response (200 OK):
{
  "message": "Welcome to the Vuzima Command Center",
  "yourData": {
    "id": 1,
    "email": "admin@pharmacy.com",
    "role": "admin",
    "created_at": "2026-03-08T12:34:56Z"
  }
}
```

### Inventory Management Endpoints

#### Add Supplier
```
POST /suppliers
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "PharmaCorp Ltd",
  "contact_info": "+234-123-456-7890"
}

Response (201 Created):
{
  "id": 1,
  "name": "PharmaCorp Ltd",
  "contact_info": "+234-123-456-7890"
}
```

#### Add Drug to Catalog
```
POST /drugs
Authorization: Bearer {token}
Content-Type: application/json

{
  "brand_name": "Panadol Extra",
  "generic_name": "Paracetamol",
  "cost_price": "150.50",
  "selling_price": "245.00",
  "supplier_id": 1
}

Response (201 Created):
{
  "id": 1,
  "brand_name": "Panadol Extra",
  "generic_name": "Paracetamol",
  "cost_price": "150.50",
  "selling_price": "245.00",
  "supplier_id": 1
}
```

#### Get All Drugs
```
GET /drugs
Authorization: Bearer {token}

Response (200 OK):
{
  "data": [
    {
      "id": 1,
      "brand_name": "Panadol Extra",
      "generic_name": "Paracetamol",
      "cost_price": "150.50",
      "selling_price": "245.00",
      "supplier": {
        "id": 1,
        "name": "PharmaCorp Ltd"
      }
    }
  ],
  "total": 1
}
```

#### Get Inventory
```
GET /
Authorization: Bearer {token}

Response (200 OK):
{
  "data": [
    {
      "id": 1,
      "batch_number": "BATCH001",
      "expiry_date": "2026-12-31",
      "quantity_on_hand": 50,
      "drug": {
        "id": 1,
        "brand_name": "Panadol Extra"
      }
    }
  ],
  "total": 1
}
```

#### Receive Stock Shipment
```
POST /receive
Authorization: Bearer {token}
Content-Type: application/json

{
  "drug_id": 1,
  "batch_number": "BATCH001",
  "expiry_date": "2026-12-31",
  "quantity": 100,
  "movement_type": "adjustment"
}

Response (201 Created):
{
  "id": 1,
  "inventory_item_id": 1,
  "quantity": 100,
  "movement_type": "adjustment",
  "created_by": 1,
  "created_at": "2026-03-08T12:34:56Z"
}
```

### Dashboard Endpoints

#### Get Dashboard Summary
```
GET /dashboard/summary
Authorization: Bearer {token}

Response (200 OK):
{
  "total_drugs": 45,
  "total_stock_value": "125,480.50",
  "low_stock_items": 3,
  "expiring_soon": 2,
  "recent_transactions": 12
}
```

---

## 🗄️ Database Schema

### Entity Relationship Overview

```
┌──────────────┐
│    User      │
├──────────────┤
│ id (PK)      │
│ email        │ ← Unique
│ password_hash│
│ role         │ ← admin | staff
│ created_at   │
└──────────────┘
      │
      │ 1:N (createdBy)
      │
      ↓
┌──────────────────┐       ┌──────────────┐
│  StockMovement   │──→    │   InventoryItem
├──────────────────┤       ├──────────────┤
│ id (PK)          │       │ id (PK)      │
│ item_id (FK)     │       │ batch_number │
│ quantity         │       │ expiry_date  │
│ movement_type    │       │ qty_on_hand  │
│ created_by (FK)  │       │ drug_id (FK) │
│ created_at       │       └──────────────┘
└──────────────────┘              │
                                  │ N:1
                                  ↓
                          ┌──────────────┐
                          │    Drug      │
                          ├──────────────┤
                          │ id (PK)      │
                          │ brand_name   │
                          │ generic_name │
                          │ cost_price   │ ← Decimal(10,2)
                          │ selling_price│ ← Decimal(10,2)
                          │ supplier_id  │
                          └──────────────┘
                                  │
                                  │ N:1
                                  ↓
                          ┌──────────────┐
                          │  Supplier    │
                          ├──────────────┤
                          │ id (PK)      │
                          │ name         │
                          │ contact_info │
                          └──────────────┘
```

### Key Schema Details

**Critical Design Decision:** All monetary values use `Decimal(10,2)` type, not floats. This prevents rounding errors inherent to floating-point arithmetic (e.g., `0.1 + 0.2 ≠ 0.3` in JavaScript).

**User Roles:**
- `admin` — Full system access (user management, pricing changes)
- `staff` — Operational access (inventory updates, basic reporting)

**Movement Types:**
- `sale` — Customer purchase
- `return` — Customer return/refund
- `adjustment` — Stock count reconciliation

**Timestamps:** All `created_at` fields use PostgreSQL `TIMESTAMPTZ` for timezone-aware tracking across geographically distributed pharmacies.

---

## ⚙️ Configuration

### Environment Variables

Create `.env` file in `api/` directory with these variables:

```bash
# Database Connection
DATABASE_URL=postgresql://vuzima_admin:dev_password_123@localhost:5432/vuzima_db

# Redis Connection
REDIS_URL=redis://localhost:6379

# JWT Configuration
JWT_SECRET=your_secret_key_should_be_at_least_32_characters_long
JWT_EXPIRE=7d

# Server Configuration
PORT=4000
NODE_ENV=development

# Logging Level
LOG_LEVEL=debug  # debug | info | warn | error
```

### Production Environment

For production deployment:

```bash
NODE_ENV=production
JWT_SECRET=$(openssl rand -base64 32)  # Generate secure random key
DATABASE_URL=postgresql://prod_user:$(tr -dc A-Za-z0-9 </dev/urandom | head -c 32)@prod-db.example.com:5432/vuzima_prod
REDIS_URL=redis://:$(tr -dc A-Za-z0-9 </dev/urandom | head -c 32)@prod-cache.example.com:6379
```

### Docker Compose Customization

Edit `docker-compose.yml` to modify:
- Database credentials (security warning: change in production)
- Port mappings
- Volume persistence paths
- Network settings

---

## 🔧 Development Workflow

### Prerequisites Setup

```bash
# Install pnpm globally (if not already installed)
npm install -g pnpm@10.17.1

# Initialize TypeScript configuration
cd api
pnpm exec tsc --init
```

### Database Migrations

```bash
# Create new migration after schema changes
pnpm prisma migrate dev --name add_new_feature

# Review generated SQL in migrations/ directory
# Edit if needed

# Rollback to previous state
pnpm prisma migrate resolve --rolled-back 20260308222238

# Production deployment (no prompts)
pnpm prisma migrate deploy
```

### Local Development

```bash
# Start in watch mode (auto-reload on file changes)
pnpm dev

# Compile TypeScript to JavaScript
pnpm build

# Run compiled code
pnpm start

# Type checking without compilation
pnpm exec tsc --noEmit
```

### Code Quality

```bash
# Check for TypeScript errors
pnpm exec tsc --noEmit

# Format code (if prettier is added)
pnpm exec prettier --write src/

# Lint (if eslint is added)
pnpm exec eslint src/
```

### Database Inspection

```bash
# Connect to database shell
docker-compose exec db psql -U vuzima_admin -d vuzima_db

# Example queries:
SELECT * FROM users;
SELECT COUNT(*) FROM drugs;
SELECT * FROM inventory_items WHERE expiry_date < NOW();
```

---

## 🌍 Deployment

### Docker Build & Registry

```bash
# Build API image
docker build -f Dockerfile.api -t vuzima-api:1.0.0 .

# Tag for registry
docker tag vuzima-api:1.0.0 registry.example.com/vuzima-api:1.0.0

# Push to container registry
docker push registry.example.com/vuzima-api:1.0.0
```

### Production Checklist

- [ ] Verify all environment variables are set securely
- [ ] Rotate database credentials from development values
- [ ] Enable HTTPS/TLS for all external traffic
- [ ] Configure database backups (daily minimum)
- [ ] Set up Redis persistence (RDB or AOF)
- [ ] Implement request rate limiting
- [ ] Enable audit logging for all user actions
- [ ] Configure health check endpoints for load balancer
- [ ] Set up monitoring/alerting for critical metrics
- [ ] Test database recovery procedure

### Kubernetes Deployment (Example)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: vuzima-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: vuzima-api
  template:
    metadata:
      labels:
        app: vuzima-api
    spec:
      containers:
      - name: api
        image: registry.example.com/vuzima-api:1.0.0
        ports:
        - containerPort: 4000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: vuzima-secrets
              key: database-url
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: vuzima-secrets
              key: redis-url
        livenessProbe:
          httpGet:
            path: /
            port: 4000
          initialDelaySeconds: 10
          periodSeconds: 30
```

---

## 🆘 Troubleshooting

### Common Issues & Solutions

#### **Docker containers won't start**
```bash
# Check container logs
docker-compose logs db
docker-compose logs cache

# Restart services
docker-compose down
docker-compose up -d

# Remove orphaned containers
docker-compose down --remove-orphans
```

#### **Database connection refused**
```bash
# Verify PostgreSQL is accepting connections
docker-compose exec db pg_isready -U vuzima_admin

# Test connection string
psql $DATABASE_URL -c "SELECT 1;"

# Check if port 5432 is accessible
netstat -nl | grep 5432
```

#### **Redis connection timeout**
```bash
# Verify Redis is running
docker-compose exec cache redis-cli ping
# Expected output: PONG

# Check Redis memory
docker-compose exec cache redis-cli INFO memory
```

#### **TypeScript compilation errors**
```bash
# Verify TypeScript versions match
pnpm list typescript

# Rebuild type definitions
pnpm exec tsc --skipLibCheck
```

#### **JWT token invalid/expired**
```bash
# Check token expiration in .env
# Default: JWT_EXPIRE=7d

# Decode token to inspect claims (use jwt.io or):
node -e "console.log(require('jsonwebtoken').decode(process.argv[1]))" YOUR_TOKEN_HERE

# Generate new token via login endpoint
```

#### **Out of Memory errors**
```bash
# Increase Node.js heap size
NODE_OPTIONS=--max-old-space-size=4096 pnpm dev

# Check current memory usage
docker stats vuzima_db vuzima_cache
```

### Support Resources

- **Documentation:** See `docs/` folder for detailed guides
- **Issues:** Report bugs via GitHub Issues with reproduction steps
- **Discord:** Join community chat for quick questions
- **Email:** support@vuzima.dev

---

## 🤝 Contributing

### Development Standards

We follow these practices for all contributions:

1. **Git Workflow**
   ```bash
   # Create feature branch from main
   git checkout -b feature/your-feature-name
   
   # Commit with descriptive messages
   git commit -m "feat: Add new authentication method"
   
   # Push and create Pull Request
   git push origin feature/your-feature-name
   ```

2. **Code Style**
   - Use TypeScript strict mode
   - Follow existing naming conventions
   - Add JSDoc comments for public functions
   - Write meaningful variable names (avoid `x`, `temp`, `data`)

3. **Type Safety**
   ```typescript
   // ✅ Good
   interface UserRequest {
     email: string;
     password: string;
   }
   
   // ❌ Avoid
   interface UserRequest {
     [key: string]: any;
   }
   ```

4. **Database Changes**
   - Create migrations for any schema modifications
   - Write migration descriptions: `pnpm prisma migrate dev --name describe_change`
   - Test rollback: `pnpm prisma migrate resolve --rolled-back {migration_id}`

5. **Testing Requirements** (when added)
   - Unit tests for business logic
   - Integration tests for API endpoints
   - Minimum 70% code coverage

### Pull Request Guidelines

- **Title Format:** `[type]: Brief description`
  - Types: `feat` (feature), `fix` (bug fix), `refactor`, `docs`, `test`, `chore`
- **Description:** Reference related issues (#123)
- **Testing:** Include steps to verify changes
- **Commits:** Squash multiple commits into logical units before merging

### Issue Reporting

Before creating an issue, check:
- [ ] Issue doesn't already exist
- [ ] You've checked the troubleshooting section
- [ ] You can reproduce the issue consistently

**Issue template:**
```markdown
## Description
Clear description of the problem/feature request

## Steps to Reproduce
1. Step one
2. Step two

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- Node version: x.x.x
- OS: Windows/Mac/Linux
- Docker version: x.x.x
```

---

## 📊 Project Metrics

| Metric | Value |
|--------|-------|
| **API Endpoints** | 11 core operations |
| **Database Tables** | 5 (Users, Drugs, Suppliers, InventoryItem, StockMovement) |
| **Authentication Methods** | JWT + Role-based Access |
| **Max Concurrent Connections** | Limited by PostgreSQL pool (default: 20) |
| **Cache Backend** | Redis 7-Alpine |
| **Response Time Target** | <100ms for 95th percentile |
| **Uptime SLA** | 99.5% (when deployed on production infrastructure) |

---

## 📜 License

This project is proprietary software. Unauthorized copying, modification, or distribution is prohibited.

**Copyright © 2026 Vuzima Development Team**

For licensing inquiries, contact: licensing@vuzima.dev

---

## 🔗 Quick References

- [Docker Documentation](https://docs.docker.com/)
- [Express.js Guide](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Manual](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/documentation)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)

---

## 📞 Contact & Support

- **Project Lead:** [Your Name/Team](mailto:lead@vuzima.dev)
- **Technical Issues:** [GitHub Issues](https://github.com/your-org/vuzima-app/issues)
- **Documentation:** [Wiki](https://github.com/your-org/vuzima-app/wiki)
- **Email Support:** support@vuzima.dev

---

**Made with ❤️ for healthcare in Africa**

Last updated: March 2026 | Status: Active Development | Version: 1.0.0-beta

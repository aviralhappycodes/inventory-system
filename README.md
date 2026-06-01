# InvenFlow — Inventory & Order Management System

A production-ready full-stack application to manage products, customers, and orders with real-time inventory tracking.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Python + FastAPI |
| Database | PostgreSQL 16 |
| Containerization | Docker + Docker Compose |

## Features

- **Products** — CRUD with SKU uniqueness, stock tracking, low-stock alerts
- **Customers** — Unique email enforcement, full management
- **Orders** — Multi-product orders, auto stock deduction on order, stock restoration on cancel
- **Dashboard** — Live summary: total products, customers, orders, low-stock list
- **Business Rules** — Insufficient stock blocked, totals auto-calculated, full validation

## Quick Start

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/inventory-system.git
cd inventory-system

# 2. Setup environment
cp .env.example .env

# 3. Run everything
docker-compose up --build
```

Open:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/docs

## API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /products/ | List all |
| POST | /products/ | Create |
| GET | /products/{id} | Get one |
| PUT | /products/{id} | Update |
| DELETE | /products/{id} | Delete |

### Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /customers/ | List all |
| POST | /customers/ | Create |
| GET | /customers/{id} | Get one |
| DELETE | /customers/{id} | Delete |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /orders/ | List all |
| POST | /orders/ | Create (reduces stock) |
| GET | /orders/{id} | Get one |
| DELETE | /orders/{id} | Cancel (restores stock) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /dashboard/ | Summary stats |

## Project Structure

```
inventory-system/
├── backend/
│   ├── app/
│   │   ├── core/database.py
│   │   ├── models/models.py
│   │   ├── schemas/schemas.py
│   │   ├── routers/
│   │   │   ├── products.py
│   │   │   ├── customers.py
│   │   │   ├── orders.py
│   │   │   └── dashboard.py
│   │   └── main.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/api.js
│   │   └── App.jsx
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
└── .gitignore
```

## Environment Variables

Copy `.env.example` to `.env` and update:

```env
POSTGRES_USER=inventoryuser
POSTGRES_PASSWORD=your_strong_password
POSTGRES_DB=inventory_db
VITE_API_URL=http://localhost:8000
```

## Deployment

- **Backend**: https://inventory-backend-tdz6.onrender.com
- **Frontend**: https://inventory-system-five-beta.vercel.app/
- **Docker Image**: https://hub.docker.com/r/aviral899978/inventory-system/tags

## License

MIT

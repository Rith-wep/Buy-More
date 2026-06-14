<div align="center">

#  Buy More E-Mart

**A dual-mode e-commerce platform built with React + Vite**  
Mobile-first Shopper App · Browser-based Admin & Seller Dashboard

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-007FFF?style=for-the-badge&logo=mui&logoColor=white)

</div>

---

##  Overview

Buy More E-Mart is a **React + Vite** frontend project with two independently switchable app modes, controlled by a single environment variable:

| Mode | Description |
|------|-------------|
| `telegram` | Mobile-first shopper/customer flow — planned for Telegram WebApp integration |
| `admin` | Browser-based admin & seller dashboard — responsive across mobile, tablet, and desktop |

```env
# .env
VITE_APP_TYPE=admin   # or: telegram
```

---

##  Features

###  Admin App
- Secure login with role-based routing (Admin / Seller)
- Dashboard overview with summary cards
- Manage **Orders**, **Products**, **Sellers**, and **Categories**
- MUI Data Grid tables for clean data management
- Protected routes with auth persistence

###  Seller App
- Dedicated seller dashboard
- Seller order list and detailed order view
- Role-separated navigation and layout

###  Shopper App
- Mobile-first customer flow
- Product listing with category filtering
- Cart with quantity controls and item removal
- Full checkout flow:
  -  Address →  Order Summary →  Payment →  Invoice
- Bottom navigation bar
- Local cart persistence via `localStorage`
- Telegram user ID utility (ready for WebApp integration)

---

##  Routes

<details>
<summary><strong>Shopper Routes</strong></summary>

| Path | Page |
|------|------|
| `/` | Home / Product Listing |
| `/category` | Category Browser |
| `/cart` | Shopping Cart |
| `/payment` | Checkout & Payment |
| `/login` | Shopper Login |

</details>

<details>
<summary><strong>Admin Routes</strong></summary>

| Path | Page |
|------|------|
| `/login` | Admin Login |
| `/admin` | Dashboard Overview |
| `/admin/orders` | Order Management |
| `/admin/products` | Product Management |
| `/admin/sellers` | Seller Management |
| `/admin/categories` | Category Management |

</details>

<details>
<summary><strong>Seller Routes</strong></summary>

| Path | Page |
|------|------|
| `/seller` | Seller Dashboard |
| `/seller/orders` | Order List |
| `/seller/orders/:id` | Order Detail |

</details>

---

## 🛠 Tech Stack

| Category | Tools |
|----------|-------|
| **Frontend** | React 19, Vite, Tailwind CSS |
| **State Management** | Redux Toolkit (products, cart, auth, orders, category, errors) |
| **Routing** | React Router |
| **UI Components** | MUI, MUI Data Grid, React Icons, Lucide React |
| **Forms** | React Hook Form |
| **Notifications** | React Hot Toast |

---

##  Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@emart.com` | `admin123` |
| Seller | `seller@emart.com` | `seller123` |

>  Auth is currently mock/demo only. Backend integration is planned.

---

##  Roadmap

- [ ] Connect shopper flow with Telegram WebApp
- [ ] Improve responsive layout across all 3 screen sizes (mobile / tablet / desktop)
- [ ] Replace mock auth with real JWT authentication
- [ ] Replace static data with live backend APIs
- [ ] Clean up lint issues and finalize incomplete admin actions

---

##  State Management

Redux store slices configured for:
- `products` — product listing and filters
- `carts` — cart state with localStorage persistence
- `auth` — auth state with localStorage persistence
- `orders` — order management
- `category` — category data
- `error` — global error handling

---

<div align="center">

Built by [Hong Sovannarith](https://github.com/Rith-wep)

</div>

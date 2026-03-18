# Buy More E-Mart

Buy More E-Mart is a React + Vite frontend project with two app modes:

- Shopper app: mobile-first customer flow, planned for Telegram WebApp integration later
- Admin app: browser-based dashboard, intended to be responsive across mobile, tablet, and desktop

## Current App Modes

App mode is controlled by `VITE_APP_TYPE` in `.env`.

- `telegram`: loads the shopper/customer flow
- `admin`: loads the admin and seller dashboard flow

Current `.env` value:

```env
VITE_APP_TYPE=admin
```

## What Has Been Done

### Core setup

- Set up the project with Vite and React
- Added Tailwind CSS for styling
- Added Redux store for app state management
- Added React Router for route-based app separation
- Added React Hot Toast for notifications
- Added MUI and Data Grid for admin tables and UI sections

### Shopper app

- Created a mobile-first shopper flow
- Added home page with product listing
- Added category page
- Added cart page with quantity controls and item removal
- Added checkout flow with:
  - address step
  - order summary step
  - payment step
  - invoice screen
- Added bottom navigation for shopper flow
- Added reusable product and filter components
- Added local cart persistence with `localStorage`
- Added Telegram helper utility to read Telegram user id later when integrated

### Admin app

- Added admin login screen
- Added protected route handling
- Added role-based navigation for:
  - admin
  - seller
- Added admin layout and seller layout
- Added admin dashboard overview cards
- Added admin sections for:
  - orders
  - products
  - sellers
  - categories
- Added seller dashboard
- Added seller orders list
- Added seller order details page
- Added product table UI for admin management

### State management

- Configured store slices/reducers for:
  - products
  - carts
  - auth
  - orders
  - category
  - error handling
- Added cart state persistence
- Added auth state persistence

### Mock/demo implementation

- Added mock login users for admin and seller
- Added static/mock product data
- Added mock order-related utilities
- Added local/demo behavior for product, order, and dashboard sections

## Current Routes

### Shopper routes

- `/`
- `/category`
- `/cart`
- `/payment`
- `/login`

### Admin routes

- `/login`
- `/admin`
- `/admin/orders`
- `/admin/products`
- `/admin/sellers`
- `/admin/categories`

### Seller routes

- `/seller`
- `/seller/orders`
- `/seller/orders/:id`

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Redux Toolkit store setup
- React Router
- React Hook Form
- MUI
- MUI Data Grid
- React Icons
- Lucide React
- React Hot Toast

## Current Status

- Shopper side is being built as mobile-first
- Admin side is being built for browser use with responsive layouts
- Telegram integration is planned but not connected yet
- Authentication is currently mock/demo only
- Most data is currently static/local and not connected to a backend API yet

## Demo Login

- Admin: `admin@emart.com` / `admin123`
- Seller: `seller@emart.com` / `seller123`

## Run Locally

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

Lint project:

```bash
npm run lint
```

## Next Planned Work

- Connect shopper flow with Telegram WebApp
- Improve responsive behavior for admin across 3 screen sizes
- Replace mock auth with real authentication
- Replace static data with backend APIs
- Clean up current lint issues and incomplete admin actions

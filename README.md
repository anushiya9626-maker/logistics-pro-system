# LogisticsPro - Logistics Management System

**Task ID:** `WD-LOG-001`  
**Student Code:** `DAS-LOG-001`  
**Submission Reference:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

---

## Project Overview

**LogisticsPro** is a complete, responsive, frontend-only Logistics Management System built using **pure HTML5, CSS3, and Vanilla JavaScript**. It models real-world pan-India freight and supply-chain operations across major hubs such as **Mumbai, Delhi NCR, Chennai, Bangalore, Hyderabad, Pune, Kolkata, and Ahmedabad**, using `localStorage` for full client-side data persistence without any external backend or database.

---

## Key Features & Modules

1. **Authentication Screen (Login / Register / One-Click Demo Login)**
   - Simulated user authentication with sign-in, account registration, role selection, and one-click Demo Admin access (`admin@logisticspro.in` / `admin123`), persisted in `localStorage`.

2. **Operations Dashboard**
   - Live KPI cards: **Total Shipments**, **Active Fleet**, **Warehouse Capacity %**, **Delivered Orders**, and **Freight Revenue (₹)**.
   - Interactive SVG Donut Chart for Shipment Status Breakdown, regional warehouse utilization progress bars, and a Recent Shipments table with quick Track/View actions.

3. **Shipment Management (Full CRUD, Search & Filter)**
   - Create, view details, edit, and delete shipments with Tracking Number (`LOG-2026-001`), Origin, Destination, Status (`Pending`, `In Transit`, `Out for Delivery`, `Delivered`, `Cancelled`), Driver, Vehicle, Estimated Delivery, Actual Delivery, Freight Cost, and Current Checkpoint.
   - Real-time search bar and status dropdown filter.

4. **Fleet & Driver Management**
   - **Vehicles Tab:** Add, edit, delete, search, filter, and toggle status (`Active` / `Maintenance`) for trucks, trailers, refrigerated vans, and cargo vans.
   - **Drivers Tab:** Manage driver profiles, license numbers, `+91` contact details, assigned vehicles, and duty status (`Available`, `On Duty`, `Off Duty`).

5. **Warehouse Management**
   - Monitor regional fulfillment hubs with capacity utilization progress bars (color-coded by threshold).
   - Add/edit/delete warehouses and manage per-warehouse inventory items with live `+10` / `-10` stock adjustments and capacity validation.

6. **Route Planning**
   - Interactive pan-India route planner with Origin Hub, Destination Hub, comma-separated intermediate stops, Assigned Vehicle, and Dispatch Mode (`Express`, `Standard`, `Eco`).
   - Calculates estimated road distance (km), transit duration (hours), freight cost (₹), and renders a visual checkpoint path with full save/edit/delete/filter support.

7. **Order Management**
   - Full CRUD, search, and status filtering for customer orders (`ORD-2026-101`, etc.).
   - Includes a one-click **"Convert"** action to turn a customer order into a tracked shipment and link its generated Tracking Number automatically.

8. **Real-Time Tracking System**
   - Search by Tracking Number (e.g., `LOG-2026-001`) or use quick-select chips and the topbar quick-track box.
   - Displays a 4-stage visual milestone timeline (`Pending` → `In Transit` → `Out for Delivery` → `Delivered`), a simulated live route progress bar with a moving truck indicator, and a **"Simulate Next Stage"** control.

9. **Reports & Analytics**
   - Delivery performance metrics (On-Time Delivery Rate, Fleet Readiness, Filtered Revenue), Shipment Status Summary, Regional Corridor Performance bars, and a Detailed Shipment Ledger.
   - Working **Export CSV** download and **Print / PDF Report** (`@media print` formatted) actions.

10. **UI/UX & Theme Support**
    - Responsive collapsible left sidebar with mobile hamburger drawer, Dark Mode toggle persisted in `localStorage`, toast notifications, and a **Reset Demo Data** option.

---

## Tech Stack

- **Markup:** HTML5 (Semantic structure, accessible modals and tables)
- **Styling:** CSS3 (Custom properties, Flexbox, CSS Grid, Responsive Media Queries, Print CSS, Dark Mode)
- **Logic & Persistence:** Vanilla JavaScript (ES6+, Modular IIFE architecture, `localStorage`, Blob CSV Export)
- **Typography & Icons:** Google Fonts (`Inter`, `Poppins`) & Font Awesome 6 (`6.5.1`)

---

## Project Structure

```text
LOGISTICS/
├── index.html   # Application shell, auth screen, all 8 operational views, and modal template
├── style.css    # Brand theme (#0EA5E9 / #0284C7 / #F4F9FD / #0F0E1A), dark mode, responsive & print styles
├── script.js    # Indian logistics seed data, localStorage persistence, CRUD, search/filter, routing & reports
└── README.md    # Documentation and setup instructions
```

---

## Setup & Usage Instructions

1. **Download or Clone** this repository into a local folder (e.g., `LOGISTICS`).
2. **Open `index.html`** directly in any modern web browser (Chrome, Edge, Firefox, Safari) — no build tools, Node.js, or backend server required.
   - *Optional:* You can also serve it locally using VS Code **Live Server** or `python -m http.server 8080`.
3. **Sign In:**
   - Click **One-Click Demo Login (Admin)** on the login screen, or enter `admin@logisticspro.in` / `admin123`, or create a new operator account via the **Create Account** tab.
4. **Explore & Test:**
   - All changes are automatically saved to your browser's `localStorage`.
   - Use **Reset Demo Data** in the sidebar footer anytime to restore the pre-populated Indian logistics dataset.

---

## Reference

- Submission & Task Guidelines Reference: [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

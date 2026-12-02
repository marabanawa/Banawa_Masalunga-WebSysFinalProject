# 🍔 MunchTrack
### An Integrated Web-Based Inventory and Sales Analytics System for Food and Beverage Businesses

**Track. Manage. Grow.**

MunchTrack is a web-based inventory and sales management system designed to help small food and beverage businesses organize their products, monitor stock levels, record sales transactions, and analyze business performance.

The system provides a centralized platform for managing inventory and viewing sales information through a user-friendly dashboard.

---

## 📌 Features

### 1. Dashboard
- View total number of products.
- Monitor today's sales.
- Track low-stock products.
- View monthly revenue.
- Monitor recent sales trends.
- View top-selling products section.

### 2. Product Management
- Add new products.
- Upload product images.
- Assign product categories.
- Set selling prices.
- Set initial stock quantities.
- Configure minimum stock alerts.
- Edit product prices.
- Delete products.

### 3. Inventory Management
- View available product stocks.
- Monitor stock status.
- Identify low-stock products.
- Identify out-of-stock products.
- Record stock-in transactions.
- Record stock-out transactions.

### 4. Sales Management
- Create new sales transactions.
- Search available products.
- Add products to the shopping cart.
- Calculate transaction totals.
- Select payment methods.
- Automatically deduct sold quantities from inventory.
- View sales transaction history.

### 5. Sales Analytics
- View total sales.
- View total orders.
- Identify top product categories.
- Analyze recent sales trends.

### 6. Categories
- Add product categories.
- View available categories.
- Delete categories.

### 7. Notifications
- Monitor low-stock products.
- Receive inventory stock alerts.

### 8. Reports
- Generate sales reports.
- Generate inventory reports.
- Download reports in CSV format.

### 9. Settings
- Manage profile information.
- Upload profile pictures.
- Change password (demonstration).
- Configure business preferences.
- Select currency.
- Set default tax rate.
- Enable low-stock email notification preferences.

---

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- Font Awesome 6

**Backend**
- Node.js
- Express.js
- REST API

**Data Storage**
- JSON file (`db.json`)
- Browser Local Storage

**Development Tools**
- Visual Studio Code
- Git
- GitHub

---

## 📂 Project Structure

```text
MunchTrack/
│
├── Frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── products.html
│   ├── add-product.html
│   ├── categories.html
│   ├── inventory.html
│   ├── stock-in.html
│   ├── stock-out.html
│   ├── new-sale.html
│   ├── sales.html
│   ├── analytics.html
│   ├── reports.html
│   ├── notifications.html
│   ├── settings.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── data.js
│       ├── layout.js
│       ├── dashboard.js
│       ├── products.js
│       ├── inventory.js
│       ├── new-sale.js
│       └── sales.js
│
└── Backend/
    ├── data/
    │   └── db.json
    │
    ├── package.json
    └── server.js
```

*Note: This represents the logical organization of the project files. Adjust folder names to match your actual GitHub repository.*

---

## ⚙️ Installation and Setup

Follow these steps to run MunchTrack on your local computer.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com/)

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd MunchTrack
```

### Step 2: Install Backend Dependencies

Navigate to the backend folder:

```bash
cd Backend
```

Install the required dependencies:

```bash
npm install
```

### Step 3: Start the Backend Server

Run the following command:

```bash
npm start
```

The backend API will run at:

```text
http://localhost:3000
```

### Step 4: Run the Frontend

1. Open the project in Visual Studio Code.
2. Locate `index.html` inside the Frontend folder.
3. Right-click the file.
4. Select **Open with Live Server**.
5. The MunchTrack login page should open in your browser.

Make sure the backend server is running while using the frontend.

---

## 🔗 API Endpoints

The backend provides REST API endpoints for managing system data.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/products` | Retrieve products |
| GET | `/api/products/:id` | Retrieve a product |
| POST | `/api/products` | Add a product |
| PATCH | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| POST | `/api/stock/in` | Record stock-in |
| POST | `/api/stock/out` | Record stock-out |
| GET | `/api/stock/movements` | Retrieve stock movements |
| GET | `/api/sales` | Retrieve sales records |
| POST | `/api/sales` | Create a sales transaction |
| GET | `/api/stats` | Retrieve dashboard statistics |

---

## 💾 Data Storage

MunchTrack currently uses a JSON-based storage implementation for backend records.

The `db.json` file stores:
- Business information
- Product records
- Sales transactions
- Stock movement records

Browser Local Storage is also used for selected frontend information, such as product categories and profile pictures.

---

## 🎯 Project Objectives

MunchTrack aims to:

1. Develop a centralized system for managing products and inventory.
2. Provide accurate stock monitoring through stock-in and stock-out transactions.
3. Help business owners identify products that are running low.
4. Simplify sales transaction recording.
5. Present sales information through analytics and dashboard summaries.
6. Generate reports that support inventory and business decision-making.

---

## 👥 Target Users

Small food and beverage businesses, including:

- Cafés
- Milk tea shops
- Restaurants
- Bakeries
- Snack shops
- Small food stalls

---

## 📌 Project Information

**Project Name:** MunchTrack

**Project Type:** Web-Based Inventory and Sales Analytics System

**Target Industry:** Food and Beverage Businesses

**Purpose:** Academic / Educational Project

---

## 📄 License

This project was developed for educational and academic purposes.


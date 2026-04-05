# 💰 Finance Tracker API

A secure and scalable **RESTful API** for tracking personal finances, built with Node.js, Express, and MongoDB.
It supports authentication, income/expense management, analytics, and API documentation using Swagger.

---

## 🚀 Features

* 🔐 JWT Authentication (Register & Login)
* 📊 Income & Expense Tracking
* 📁 Category-wise Breakdown
* 📈 Monthly Trends Analytics
* 📄 Pagination & Filtering
* 🛡 Protected Routes (Middleware-based auth)
* 📘 Swagger API Documentation
* ⚡ Clean MVC Architecture

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JWT (JSON Web Token)
* **Documentation:** Swagger (OpenAPI)
* **Other:** dotenv, bcryptjs

---

## 📂 Project Structure

```
Finance-Tracker(backend)/
│── src/
│   ├── config/        # DB & Swagger config
│   ├── controllers/   # Business logic
│   ├── middleware/    # Auth middleware
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API routes
|   ├── app.js 
│
│── server.js
│── .env
│── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone the repo

```bash
git clone https://github.com/ShivaniAgarwal01/Finance-Tracker.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 🔑 Authentication APIs

### Register

```
POST /api/auth/register
```

**Body:**

```json
{
  "name": "Shivani",
  "email": "shivani@gmail.com",
  "password": "123456"
}
```

---

### Login

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "shivani@gmail.com",
  "password": "123456"
}
```

**Response:**

```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN"
}
```

---

## 🔐 Protected Routes

All protected routes require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 📊 Records APIs

### Get All Records (with pagination)

```
GET /api/records?page=1&limit=10
```

---

### Add Record

```
POST /api/records
```

**Body:**

```json
{
  "amount": 500,
  "type": "expense",
  "category": "food",
  "date": "2026-04-05"
}
```

---

### Update Record

```
PUT /api/records/:id
```

---

### Delete Record

```
DELETE /api/records/:id
```

---

## 📈 Analytics APIs

### Dashboard Summary

```
GET /api/analytics/summary
```

### Category Breakdown

```
GET /api/analytics/categories
```

### Monthly Trends

```
GET /api/analytics/trends
```

---

## 📘 API Documentation (Swagger)

Access Swagger UI:

```
http://localhost:5000/api-docs
```

👉 Click **Authorize** and enter:

```
Bearer <your_token>
```

---

## 🧪 Testing

You can test APIs using:

* Swagger UI (recommended)
* Postman

---

## 🧠 Future Improvements

* ✅ Refresh Token System
* ✅ Role-based Authorization
* ✅ Export data (CSV/PDF)
* ✅ Budget tracking
* ✅ Notifications

---

## 👨‍💻 Author

**Shivani Agarwal**
GitHub: https://github.com/ShivaniAgarwal01
---

## ⭐ If you like this project

Give it a star ⭐ on GitHub!

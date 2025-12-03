A full-stack MERN application implementing:

- Secure Authentication using **JWT + httpOnly Cookies**
- Policy Input Validation
- Policy Benefit Calculation
- Benefit Illustration Table Generation
- Protected Routes (only logged-in users can access calculation)
- Scalable architecture to support **millions of records**

---

# 📚 **Table of Contents**

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Environment Setup](#environment-setup)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Authentication Flow](#authentication-flow)
- [Protected Routes Logic](#protected-routes-logic)
- [Policy Calculation Logic](#policy-calculation-logic)
- [Year-wise Benefit Illustration Logic](#year-wise-benefit-illustration-logic)
- [Scalable Architecture](#scalable-architecture)
- [API Endpoints](#api-endpoints)
- [Future Enhancements](#future-enhancements)

---

# 🧩 **Project Overview**

This system allows a user to:

✔ Register and Login
✔ Process policy inputs
✔ Run validations based on rules given in the Excel sheet
✔ Calculate projected benefits
✔ Generate a **year-wise benefit illustration table**
✔ Only authenticated users can access policy calculation

---

# 🛠 **Tech Stack**

## **Frontend**

- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM
- Context API (Authentication)

## **Backend**

- Node.js + Express
- MongoDB (Mongoose)
- JSON Web Token (JWT)
- cookie-parser (secure cookie auth)
- Helmet
- CORS

---

# 📁 **Folder Structure**

```
MERN-assignment/
│
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── app.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```

---

# 🔧 **Environment Setup**

Create `backend/.env`:

```
PORT=4000
MONGO_URI=your_mongo_url
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=1d
```

No `.env` needed for frontend.

---

# 🚀 **Backend Setup**

```bash
cd backend
npm install
npm run dev
```

Runs at:

```
http://localhost:4000
```

---

# 🚀 **Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

Runs at:

```
http://localhost:5173
```

---

# 🔐 **Authentication Flow (JWT + httpOnly Cookies)**

### ✔ 1. User Registers

Data stored in MongoDB. Password hashed using **bcrypt**.

### ✔ 2. User Logs In

Backend:

- Generates JWT token
- Stores it inside **httpOnly cookie**
  (cannot be accessed by JS → protected from XSS)

### ✔ 3. Auto Login

Every page refresh calls:

```
GET /api/auth/me
```

If cookie token is valid → `isAuthenticated = true`

### ✔ 4. Logout

Backend clears the cookie:

```js
res.clearCookie("token");
```

Frontend sets:

```js
isAuthenticated = false;
```

---

# 🛡 **Protected Routes Logic**

Some pages require the user to be authenticated:

- `/calculate`
- `/illustration`

Frontend:

```jsx
<ProtectedRoute>
  <PolicyCalc />
</ProtectedRoute>
```

If not authenticated:

```jsx
return <Navigate to="/" replace />;
```

Backend also validates cookie token:

```js
const token = req.cookies.token;
jwt.verify(token);
```

This ensures **double-layer security**.

---

# 🧮 **Policy Calculation Logic**

The policy calculation follows the **rules from the Excel sheet**.

### ✔ Step 1 — Validate Inputs

We validate:

- Age must be >= 18
- Premium must be a valid positive amount
- Term must be >= minimum allowed term
- Policy type is required
- Sum assured must be valid

If any fail → return validation error.

---

# 🎂 **Step 2 — Age Calculation (Completed Birthday Logic)**

Age is calculated using:

```js
age = currentYear - dobYear;
if (today < birthday this year) age -= 1;
```

This matches insurance industry standard.

---

# 📘 **Step 3 — Policy Type Logic**

Three sample policy types:

### **TERM Policy**

- Pure risk cover
- Benefit multiplier = lower (example: 1.05 per year)

### **ENDOWMENT Policy**

- Savings + insurance
- Benefit multiplier = medium (example: 1.10)

### **MONEY BACK Policy**

- Returns % periodically
- Benefit multiplier = higher (example: 1.20)

Actual multipliers come from Excel sheet values.

---

# 📊 **Step 4 — Benefit Multiplier Based on Age**

| Age Range | Benefit Multiplier |
| --------- | ------------------ |
| Below 30  | 1.20               |
| 30–45     | 1.10               |
| Above 45  | 1.05               |

---

# 🧠 **Example Calculation Formula**

```
benefitFactor = ageMultiplier * policyTypeMultiplier

projectedBenefit = premiumPaid * benefitFactor
```

---

# 📆 **Year-wise Benefit Illustration Logic**

For each year (1 to Term):

### Premium Paid:

```
premiumPaid = premium * year
```

### Projected Benefit:

```
projectedBenefit = premiumPaid * benefitFactor
```

Example output structure:

```json
{
  "yearWiseBenefits": [
    { "year": 1, "premiumPaid": 10000, "projectedBenefit": 12000 },
    { "year": 2, "premiumPaid": 20000, "projectedBenefit": 24000 }
  ]
}
```

UI displays this in a dynamic table.

---

# 🧱 **Scalable Architecture Explanation**

The system is prepared for **millions of policy calculations**.

### 1️⃣ **Stateless Backend (JWT)**

No session storage → multiple servers can run behind a load balancer.

### 2️⃣ **MongoDB Sharding**

Partition data by:

- UserId
- Policy Type

Efficient at large-scale.

### 3️⃣ **Async Job Queue for Bulk Inputs**

For millions of rows:

- Upload CSV
- Store temporarily in storage
- Push each policy into **BullMQ / SQS / RabbitMQ**
- Workers process in parallel
- Results stored progressively

### 4️⃣ **Streaming Processing**

Avoids loading entire data into memory.

### 5️⃣ **Caching**

- Redis for repeated benefit calculations

### 6️⃣ **Microservices Ready**

Split into:

- Auth Service
- Policy Calculation Service
- Illustration Service

---

# 🔌 **API Endpoints**

## **Auth Endpoints**

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| POST   | /auth/register | Register user  |
| POST   | /auth/login    | Login user     |
| GET    | /auth/me       | Validate token |
| POST   | /auth/logout   | Logout user    |

---

## **Policy Endpoints**

| Method | Endpoint          | Description             |
| ------ | ----------------- | ----------------------- |
| POST   | /policy/calculate | Calculate & generate BI |

---

# 🚀 **Future Enhancements**

- Import policies from Excel/CSV
- Download PDF illustration
- Multi-policy comparison
- Dashboard analytics
- Role-based access
- Advanced validation engine

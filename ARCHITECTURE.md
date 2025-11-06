# 📊 Project Architecture & Flow Diagrams

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Home   │  │  Login   │  │ Register │  │Dashboard │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│       │              │              │              │         │
│       └──────────────┴──────────────┴──────────────┘         │
│                         │                                    │
│                   AuthContext                                │
│                         │                                    │
│                    Axios Client                              │
└─────────────────────────┬───────────────────────────────────┘
                          │ HTTP/JSON
                          │ (Port 3000 → 5000)
┌─────────────────────────┴───────────────────────────────────┐
│                    SERVER (Express.js)                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │                 Middleware Layer                    │     │
│  │  ├─ CORS                                           │     │
│  │  ├─ Body Parser                                    │     │
│  │  ├─ JWT Verification (auth.js)                     │     │
│  │  └─ Express Validator                              │     │
│  └────────────────────────────────────────────────────┘     │
│                          │                                   │
│  ┌────────────────────────────────────────────────────┐     │
│  │                   Routes Layer                      │     │
│  │  ├─ /api/auth (authRoutes.js)                     │     │
│  │  │   ├─ POST /register                            │     │
│  │  │   ├─ POST /login                               │     │
│  │  │   ├─ GET /me                                   │     │
│  │  │   └─ PUT /profile                              │     │
│  │  │                                                 │     │
│  │  └─ /api/policies (policyRoutes.js)               │     │
│  │      ├─ GET /                                      │     │
│  │      ├─ GET /:id                                   │     │
│  │      ├─ POST /                                     │     │
│  │      ├─ PUT /:id                                   │     │
│  │      └─ DELETE /:id                                │     │
│  └────────────────────────────────────────────────────┘     │
│                          │                                   │
│  ┌────────────────────────────────────────────────────┐     │
│  │                Controllers Layer                    │     │
│  │  ├─ authController.js                              │     │
│  │  └─ policyController.js                            │     │
│  └────────────────────────────────────────────────────┘     │
│                          │                                   │
│  ┌────────────────────────────────────────────────────┐     │
│  │                  Models Layer                       │     │
│  │  ├─ User.js (Mongoose Schema)                      │     │
│  │  └─ Policy.js (Mongoose Schema)                    │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────┬───────────────────────────────────┘
                          │ Mongoose ODM
                          │
┌─────────────────────────┴───────────────────────────────────┐
│                    DATABASE (MongoDB)                        │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  users collection │         │ policies collection│        │
│  │  ├─ _id          │         │  ├─ _id           │        │
│  │  ├─ name         │         │  ├─ user          │        │
│  │  ├─ email        │         │  ├─ policyNumber  │        │
│  │  ├─ password     │         │  ├─ policyType    │        │
│  │  ├─ phone        │         │  ├─ policyName    │        │
│  │  ├─ dateOfBirth  │         │  ├─ coverageAmount│        │
│  │  ├─ address      │         │  ├─ premium       │        │
│  │  ├─ role         │         │  ├─ startDate     │        │
│  │  └─ createdAt    │         │  ├─ endDate       │        │
│  └──────────────────┘         │  ├─ status        │        │
│                                │  └─ createdAt     │        │
│                                └──────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Authentication Flow Diagram

```
┌─────────┐                                              ┌─────────┐
│ Browser │                                              │  Server │
└────┬────┘                                              └────┬────┘
     │                                                        │
     │  1. User enters credentials                           │
     │  ────────────────────────────────────────────>        │
     │     POST /api/auth/login                              │
     │     { email, password }                               │
     │                                                        │
     │                      2. Validate input                 │
     │                          (express-validator)           │
     │                      <─────────────────────────        │
     │                                                        │
     │                      3. Find user in DB                │
     │                          (Mongoose)                    │
     │                      <─────────────────────────        │
     │                                                        │
     │                      4. Compare password               │
     │                          (bcrypt.compare)              │
     │                      <─────────────────────────        │
     │                                                        │
     │                      5. Generate JWT token             │
     │                          (jwt.sign)                    │
     │                      <─────────────────────────        │
     │                                                        │
     │  6. Return token + user data                          │
     │  <────────────────────────────────────────────        │
     │     { success, token, user }                          │
     │                                                        │
     │  7. Store token in localStorage                       │
     │     localStorage.setItem('token', token)              │
     │  <────────────────────────────────────────────        │
     │                                                        │
     │  8. Redirect to Dashboard                             │
     │     navigate('/dashboard')                            │
     │  <────────────────────────────────────────────        │
     │                                                        │
```

---

## 🛡️ Protected Route Access Flow

```
┌─────────┐                                              ┌─────────┐
│ Browser │                                              │  Server │
└────┬────┘                                              └────┬────┘
     │                                                        │
     │  1. Request protected resource                        │
     │  ────────────────────────────────────────────>        │
     │     GET /api/policies                                 │
     │     Authorization: Bearer <token>                     │
     │                                                        │
     │                      2. Extract token from header     │
     │                          (auth middleware)             │
     │                      <─────────────────────────        │
     │                                                        │
     │                      3. Verify token                   │
     │                          (jwt.verify)                  │
     │                      <─────────────────────────        │
     │                                                        │
     │                      4. Decode user ID from token      │
     │                      <─────────────────────────        │
     │                                                        │
     │                      5. Fetch user from DB             │
     │                          (User.findById)               │
     │                      <─────────────────────────        │
     │                                                        │
     │                      6. Attach user to request         │
     │                          (req.user = user)             │
     │                      <─────────────────────────        │
     │                                                        │
     │                      7. Proceed to controller          │
     │                          (getPolicies)                 │
     │                      <─────────────────────────        │
     │                                                        │
     │                      8. Query policies from DB         │
     │                          (Policy.find)                 │
     │                      <─────────────────────────        │
     │                                                        │
     │  9. Return policies data                              │
     │  <────────────────────────────────────────────        │
     │     { success, count, policies }                      │
     │                                                        │
     │  10. Display in Dashboard UI                          │
     │  <────────────────────────────────────────────        │
     │                                                        │
```

---

## 📋 Policy CRUD Operations Flow

```
CREATE POLICY
─────────────
Client → Server → Validate → Add user ID → Save to DB → Return policy

READ POLICIES
────────────
Client → Server → Verify Auth → Query DB (filter by user) → Return list

UPDATE POLICY
────────────
Client → Server → Verify Auth → Check ownership → Update DB → Return updated

DELETE POLICY
────────────
Client → Server → Verify Auth → Check ownership → Delete from DB → Confirm
```

---

## 🔐 Password Hashing Process

```
Registration:
────────────

Plain Password                    Hashed Password
"password123"                     "$2a$10$abc...xyz"
     │                                   ▲
     │                                   │
     ├──> Salt Generation                │
     │    (bcrypt.genSalt(10))          │
     │            │                      │
     │            ▼                      │
     └──> Hash Password ─────────────────┘
          (bcrypt.hash)


Login:
─────

User Input          Stored Hash
"password123"       "$2a$10$abc...xyz"
     │                     │
     │                     │
     └─────> bcrypt.compare ────> Boolean
                  │
                  ▼
            true/false
```

---

## 🎯 Component Hierarchy

```
App.js (Router + AuthProvider)
├── Navbar
│   ├── Brand Link
│   ├── Navigation Links
│   └── User Menu (conditional)
│
├── Routes
│   ├── Home (Public)
│   │   ├── Hero Section
│   │   ├── Features Grid
│   │   └── CTA Buttons
│   │
│   ├── Login (Public)
│   │   ├── Form Container
│   │   ├── Input Fields
│   │   ├── Validation Errors
│   │   └── Submit Button
│   │
│   ├── Register (Public)
│   │   ├── Form Container
│   │   ├── Personal Info Section
│   │   ├── Address Section
│   │   ├── Validation Errors
│   │   └── Submit Button
│   │
│   └── Dashboard (Private)
│       ├── Header
│       ├── Add Policy Button
│       ├── Policy Grid
│       │   └── Policy Cards
│       │       ├── Policy Header
│       │       ├── Policy Details
│       │       └── Action Buttons
│       └── Modal (Create/Edit)
│           ├── Form Fields
│           └── Submit/Cancel Buttons
```

---

## 📦 Data Flow Diagram

```
User Action → Component State → API Call → Server Route → 
Controller → Database → Response → Component Update → UI Render
```

**Example: Creating a Policy**

```
1. User clicks "Add Policy"
   ↓
2. Modal opens (state: showModal = true)
   ↓
3. User fills form (state: formData updates)
   ↓
4. User clicks "Create"
   ↓
5. handleSubmit() validates data
   ↓
6. policyAPI.createPolicy(formData)
   ↓
7. Axios sends POST /api/policies with token
   ↓
8. Server: auth middleware verifies token
   ↓
9. Server: policyController.createPolicy()
   ↓
10. Server: Policy.create() saves to MongoDB
    ↓
11. Server: Returns new policy object
    ↓
12. Client: Updates policies state
    ↓
13. Client: Closes modal
    ↓
14. UI: Displays new policy card
```

---

## 🔄 State Management

```
AuthContext (Global)
├── user (object or null)
├── loading (boolean)
├── error (string or null)
├── register() function
├── login() function
├── logout() function
└── updateUser() function

Dashboard Component (Local)
├── policies (array)
├── loading (boolean)
├── error (string)
├── showModal (boolean)
├── editingPolicy (object or null)
└── formData (object)
```

---

## 🌐 Request/Response Cycle

```
┌─────────────────────────────────────────────────────────────┐
│                    REQUEST CYCLE                             │
└─────────────────────────────────────────────────────────────┘

Browser
  ↓ (User Action)
React Component
  ↓ (Event Handler)
API Function (utils/api.js)
  ↓ (Axios HTTP Request)
Express Server (server.js)
  ↓
Middleware (CORS, Body Parser)
  ↓
Auth Middleware (if protected)
  ↓
Route Handler (routes/*.js)
  ↓
Controller (controllers/*.js)
  ↓
Model (models/*.js)
  ↓
MongoDB Database

┌─────────────────────────────────────────────────────────────┐
│                   RESPONSE CYCLE                             │
└─────────────────────────────────────────────────────────────┘

MongoDB Database
  ↓ (Query Result)
Model (Mongoose Schema)
  ↓ (Formatted Data)
Controller (Business Logic)
  ↓ (JSON Response)
Express Server
  ↓ (HTTP Response)
Axios (Client)
  ↓ (Promise Resolution)
React Component
  ↓ (State Update)
UI Re-render
  ↓
User Sees Updated View
```

---

This architecture ensures:
- ✅ Separation of concerns
- ✅ Scalable structure
- ✅ Secure authentication
- ✅ Efficient data flow
- ✅ Maintainable codebase

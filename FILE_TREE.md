# 🌳 Complete Project File Tree

```
Exp9/ (Online Insurance Policy Management System)
│
├── 📚 DOCUMENTATION FILES
│   ├── README.md                    # Main project documentation (comprehensive)
│   ├── QUICKSTART.md                # Quick setup guide (3-step start)
│   ├── PROJECT_SUMMARY.md           # Project completion summary
│   ├── ARCHITECTURE.md              # System architecture & diagrams
│   ├── SECURITY.md                  # Security implementation details
│   ├── API_TESTING.md               # API testing guide with examples
│   ├── DOCS_INDEX.md                # Documentation navigation index
│   ├── setup.sh                     # Automated dependency installation
│   └── check-setup.sh               # Setup verification script
│
├── 🖥️  SERVER (Backend - Node.js/Express)
│   │
│   ├── 📁 controllers/              # Business logic layer
│   │   ├── authController.js        # Authentication logic
│   │   │   ├── register()           # User registration
│   │   │   ├── login()              # User login
│   │   │   ├── getMe()              # Get current user
│   │   │   └── updateProfile()      # Update user profile
│   │   │
│   │   └── policyController.js      # Policy management logic
│   │       ├── getPolicies()        # Get all user policies
│   │       ├── getPolicy()          # Get single policy
│   │       ├── createPolicy()       # Create new policy
│   │       ├── updatePolicy()       # Update policy
│   │       └── deletePolicy()       # Delete policy
│   │
│   ├── 📁 models/                   # Database schemas
│   │   ├── User.js                  # User schema
│   │   │   ├── Fields: name, email, password, phone, dateOfBirth, address
│   │   │   ├── Password hashing (pre-save hook)
│   │   │   └── comparePassword() method
│   │   │
│   │   └── Policy.js                # Insurance policy schema
│   │       ├── Fields: policyType, policyName, coverageAmount, premium
│   │       ├── Auto-generate policy number
│   │       └── Status tracking
│   │
│   ├── 📁 routes/                   # API route definitions
│   │   ├── authRoutes.js            # Authentication routes
│   │   │   ├── POST /register       # User registration
│   │   │   ├── POST /login          # User login
│   │   │   ├── GET /me              # Get profile (protected)
│   │   │   └── PUT /profile         # Update profile (protected)
│   │   │
│   │   └── policyRoutes.js          # Policy management routes
│   │       ├── GET /                # Get all policies (protected)
│   │       ├── GET /:id             # Get single policy (protected)
│   │       ├── POST /               # Create policy (protected)
│   │       ├── PUT /:id             # Update policy (protected)
│   │       └── DELETE /:id          # Delete policy (protected)
│   │
│   ├── 📁 middleware/               # Custom middleware
│   │   └── auth.js                  # Authentication middleware
│   │       ├── protect()            # JWT token verification
│   │       └── authorize()          # Role-based authorization
│   │
│   ├── 📄 server.js                 # Express server entry point
│   │   ├── Express app setup
│   │   ├── MongoDB connection
│   │   ├── Middleware configuration (CORS, body-parser)
│   │   ├── Route mounting
│   │   └── Error handling
│   │
│   ├── 📄 package.json              # Backend dependencies
│   │   ├── express: 4.18.2
│   │   ├── mongoose: 7.6.3
│   │   ├── bcryptjs: 2.4.3
│   │   ├── jsonwebtoken: 9.0.2
│   │   ├── express-validator: 7.0.1
│   │   ├── cors: 2.8.5
│   │   └── dotenv: 16.3.1
│   │
│   ├── 📄 .env                      # Environment variables
│   │   ├── PORT=5000
│   │   ├── MONGODB_URI
│   │   ├── JWT_SECRET
│   │   ├── JWT_EXPIRE
│   │   └── NODE_ENV
│   │
│   └── 📄 .gitignore                # Git ignore rules
│       ├── node_modules/
│       ├── .env
│       └── *.log
│
└── 💻 CLIENT (Frontend - React)
    │
    ├── 📁 public/                   # Static files
    │   └── index.html               # Main HTML template
    │
    ├── 📁 src/                      # Source code
    │   │
    │   ├── 📁 components/           # Reusable React components
    │   │   ├── Navbar.js            # Navigation bar
    │   │   │   ├── Brand logo
    │   │   │   ├── Navigation links
    │   │   │   ├── User menu
    │   │   │   └── Logout button
    │   │   │
    │   │   └── PrivateRoute.js      # Protected route wrapper
    │   │       ├── Check authentication
    │   │       ├── Show loading state
    │   │       └── Redirect if not authenticated
    │   │
    │   ├── 📁 context/              # Global state management
    │   │   └── AuthContext.js       # Authentication context
    │   │       ├── User state
    │   │       ├── register() function
    │   │       ├── login() function
    │   │       ├── logout() function
    │   │       ├── updateUser() function
    │   │       └── isAuthenticated flag
    │   │
    │   ├── 📁 pages/                # Route pages
    │   │   ├── Home.js              # Landing page
    │   │   │   ├── Hero section
    │   │   │   ├── Features grid
    │   │   │   └── CTA buttons
    │   │   │
    │   │   ├── Login.js             # Login page
    │   │   │   ├── Login form
    │   │   │   ├── Form validation
    │   │   │   ├── Error handling
    │   │   │   └── Success redirect
    │   │   │
    │   │   ├── Register.js          # Registration page
    │   │   │   ├── Registration form
    │   │   │   ├── Personal info section
    │   │   │   ├── Address section
    │   │   │   ├── Form validation
    │   │   │   └── Success redirect
    │   │   │
    │   │   └── Dashboard.js         # Policy dashboard (protected)
    │   │       ├── Policy grid display
    │   │       ├── Add policy button
    │   │       ├── Policy cards
    │   │       ├── Edit/Delete actions
    │   │       ├── Create/Edit modal
    │   │       └── Policy form
    │   │
    │   ├── 📁 utils/                # Utility functions
    │   │   └── api.js               # Axios configuration
    │   │       ├── Axios instance setup
    │   │       ├── Request interceptor (add token)
    │   │       ├── Response interceptor (handle errors)
    │   │       ├── authAPI (register, login, profile)
    │   │       └── policyAPI (CRUD operations)
    │   │
    │   ├── 📄 App.js                # Main app component
    │   │   ├── Router setup
    │   │   ├── AuthProvider wrapper
    │   │   ├── Navbar
    │   │   └── Route definitions
    │   │
    │   ├── 📄 index.js              # React entry point
    │   │   └── ReactDOM.render()
    │   │
    │   └── 📄 index.css             # Global styles
    │       ├── Base styles
    │       ├── Navigation styles
    │       ├── Form styles
    │       ├── Button styles
    │       ├── Dashboard styles
    │       ├── Policy card styles
    │       └── Modal styles
    │
    ├── 📄 package.json              # Frontend dependencies
    │   ├── react: 18.2.0
    │   ├── react-dom: 18.2.0
    │   ├── react-router-dom: 6.16.0
    │   ├── axios: 1.5.1
    │   └── react-scripts: 5.0.1
    │
    └── 📄 .gitignore                # Git ignore rules
        ├── node_modules/
        ├── build/
        └── .env

```

---

## 📊 File Count Summary

### Backend (Server)
- **Controllers**: 2 files
- **Models**: 2 files
- **Routes**: 2 files
- **Middleware**: 1 file
- **Config**: 3 files (.env, package.json, .gitignore)
- **Entry**: 1 file (server.js)
- **Total**: 11 files

### Frontend (Client)
- **Components**: 2 files
- **Context**: 1 file
- **Pages**: 4 files
- **Utils**: 1 file
- **Config/Entry**: 4 files
- **Total**: 12 files

### Documentation
- **Markdown Docs**: 7 files
- **Scripts**: 2 files
- **Total**: 9 files

### **Grand Total: 32 files**

---

## 🎯 Key Components Breakdown

### Authentication Flow
```
Register.js → authAPI.register() → /api/auth/register → 
authController.register() → User.create() → MongoDB
```

### Login Flow
```
Login.js → authAPI.login() → /api/auth/login → 
authController.login() → User.findOne() + JWT → Token
```

### Policy Management Flow
```
Dashboard.js → policyAPI.createPolicy() → /api/policies → 
protect middleware → policyController.createPolicy() → 
Policy.create() → MongoDB
```

---

## 📦 Dependencies Overview

### Backend Dependencies (11 total)
- **Core**: express, mongoose
- **Security**: bcryptjs, jsonwebtoken, cors
- **Validation**: express-validator
- **Config**: dotenv
- **Dev**: nodemon

### Frontend Dependencies (5 total)
- **Core**: react, react-dom
- **Routing**: react-router-dom
- **HTTP**: axios
- **Build**: react-scripts

---

## 🔐 Security Layers

1. **Password Layer**: bcrypt hashing (User.js)
2. **Token Layer**: JWT generation (authController.js)
3. **Middleware Layer**: JWT verification (middleware/auth.js)
4. **Route Layer**: Protected routes (routes/*.js)
5. **Validation Layer**: Input validation (express-validator)
6. **Client Layer**: React protected routes (PrivateRoute.js)

---

## 🎨 UI Components Hierarchy

```
App
├── AuthProvider
│   ├── Navbar
│   └── Routes
│       ├── Home
│       ├── Login
│       ├── Register
│       └── Dashboard (Protected)
│           ├── Policy Grid
│           │   └── Policy Cards
│           └── Modal
│               └── Policy Form
```

---

## 💾 Database Collections

### users
- Documents: User accounts
- Indexes: email (unique)
- Relationships: One user → Many policies

### policies
- Documents: Insurance policies
- Indexes: policyNumber (unique)
- Relationships: Many policies → One user

---

This tree represents a complete, production-ready MERN stack application! 🚀

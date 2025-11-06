# Online Insurance Policy Management System - MERN Stack

A full-stack web application for managing insurance policies with secure user authentication.

## 🎯 Objective

To design and implement a secure user authentication system that allows new users to register and existing users to log in. This application demonstrates the integration of front-end (React), back-end (Node.js/Express), and database (MongoDB) components in a full-stack MERN application.

## ✨ Features

### Authentication & Security
- 🔐 Secure user registration with password hashing (bcryptjs)
- 🎫 JWT token-based authentication
- 🛡️ Protected routes requiring authentication
- ✅ Input validation on both client and server side
- 🔒 Password encryption with bcrypt (salt rounds: 10)

### Insurance Policy Management
- ➕ Create new insurance policies
- 📝 View all user policies
- ✏️ Update existing policies
- 🗑️ Delete policies
- 📊 Multiple policy types: Health, Life, Vehicle, Home, Travel

### User Features
- 👤 User profile management
- 📱 Responsive design for all devices
- 🎨 Modern, gradient-based UI
- ⚡ Real-time form validation
- 🔔 Success/error notifications

## 🛠️ Tech Stack

### Frontend
- **React** (v18.2.0) - UI library
- **React Router DOM** (v6.16.0) - Client-side routing
- **Axios** (v1.5.1) - HTTP client
- **CSS3** - Styling with gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** (v4.18.2) - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** (v7.6.3) - ODM for MongoDB

### Security & Validation
- **bcryptjs** (v2.4.3) - Password hashing
- **jsonwebtoken** (v9.0.2) - JWT authentication
- **express-validator** (v7.0.1) - Server-side validation
- **cors** (v2.8.5) - Cross-Origin Resource Sharing

## 📁 Project Structure

```
Exp9/
├── server/                    # Backend (Node.js/Express)
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── policyController.js # Policy CRUD operations
│   ├── models/
│   │   ├── User.js           # User schema with password hashing
│   │   └── Policy.js         # Insurance policy schema
│   ├── routes/
│   │   ├── authRoutes.js     # Auth endpoints
│   │   └── policyRoutes.js   # Policy endpoints
│   ├── middleware/
│   │   └── auth.js           # JWT verification middleware
│   ├── .env                  # Environment variables
│   ├── server.js             # Server entry point
│   └── package.json
│
└── client/                    # Frontend (React)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js     # Navigation component
    │   │   └── PrivateRoute.js # Protected route wrapper
    │   ├── context/
    │   │   └── AuthContext.js # Global auth state
    │   ├── pages/
    │   │   ├── Home.js       # Landing page
    │   │   ├── Login.js      # Login form
    │   │   ├── Register.js   # Registration form
    │   │   └── Dashboard.js  # Policy dashboard (protected)
    │   ├── utils/
    │   │   └── api.js        # Axios configuration
    │   ├── App.js            # Main app component
    │   ├── index.js          # React entry point
    │   └── index.css         # Global styles
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
```bash
cd /home/rhemi/Web_Tech_Lab/Dar_Lab/Exp9
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment variables
# Edit .env file and update:
# - MONGODB_URI (your MongoDB connection string)
# - JWT_SECRET (change to a secure random string)
# - PORT (default: 5000)

# Start the server
npm run dev
# or
npm start
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the React app
npm start
```

The client will run on `http://localhost:3000`

### 4. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
sudo systemctl start mongod
# or
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `server/.env`

## 🔑 Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insurance_db
JWT_SECRET=your_very_secure_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

⚠️ **Important**: Change `JWT_SECRET` to a strong, random string in production!

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get user profile | Private |
| PUT | `/profile` | Update user profile | Private |

### Policy Routes (`/api/policies`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all user policies | Private |
| GET | `/:id` | Get single policy | Private |
| POST | `/` | Create new policy | Private |
| PUT | `/:id` | Update policy | Private |
| DELETE | `/:id` | Delete policy | Private |

## 🧪 Testing the Application

### 1. Register a New User
1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 1234567890
   - Password: password123
   - Date of Birth: 1990-01-01
3. Click "Register"

### 2. Login
1. Navigate to `http://localhost:3000/login`
2. Enter credentials:
   - Email: john@example.com
   - Password: password123
3. Click "Login"

### 3. Create a Policy
1. After login, you'll be redirected to the dashboard
2. Click "Add New Policy"
3. Fill in policy details:
   - Type: Health
   - Name: Family Health Plan
   - Coverage: 500000
   - Premium: 5000
   - Start/End dates
4. Click "Create Policy"

### 4. Manage Policies
- View all your policies on the dashboard
- Edit existing policies
- Delete policies you no longer need

## 🔐 Security Features

1. **Password Hashing**: Uses bcryptjs with salt rounds of 10
2. **JWT Authentication**: Tokens expire after 7 days
3. **Protected Routes**: Backend middleware verifies JWT tokens
4. **Input Validation**: Both client and server-side validation
5. **CORS Protection**: Configured for secure cross-origin requests
6. **MongoDB Injection Prevention**: Using Mongoose for query sanitization

## 📚 Database Schema

### User Schema
```javascript
{
  name: String (required, max 50 chars),
  email: String (required, unique, validated),
  password: String (required, min 6 chars, hashed),
  phone: String (required, 10 digits),
  dateOfBirth: Date (required),
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String (default: 'India')
  },
  role: String (enum: ['user', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  createdAt: Date
}
```

### Policy Schema
```javascript
{
  user: ObjectId (ref: User, required),
  policyNumber: String (auto-generated, unique),
  policyType: String (enum: Health/Life/Vehicle/Home/Travel/Other),
  policyName: String (required),
  coverageAmount: Number (required),
  premium: Number (required),
  startDate: Date (required),
  endDate: Date (required),
  status: String (enum: Active/Pending/Expired/Cancelled),
  description: String (max 500 chars),
  createdAt: Date
}
```

## 🎨 UI Features

- **Gradient Background**: Modern purple gradient design
- **Responsive Cards**: Policy cards with hover effects
- **Modal Forms**: Create/Edit policies in modal dialogs
- **Status Badges**: Color-coded policy statuses
- **Form Validation**: Real-time error messages
- **Loading States**: User feedback during API calls

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env file
```

### CORS Errors
- Ensure the proxy is set in `client/package.json`
- Check CORS configuration in `server/server.js`

## 📝 Assignment Questions

1. **How does bcrypt enhance password security?**
   - Answer: Bcrypt uses salt rounds to hash passwords, making them resistant to rainbow table attacks and brute force attempts.

2. **What is JWT and why use it?**
   - Answer: JSON Web Tokens provide stateless authentication, allowing secure data transmission between client and server without session storage.

3. **Why use protected routes?**
   - Answer: Protected routes ensure only authenticated users can access certain resources, enhancing application security.

4. **What is the difference between authentication and authorization?**
   - Answer: Authentication verifies user identity, while authorization determines what resources an authenticated user can access.

## 🤝 Contributing

This is an educational project for Web Technology Lab. Feel free to extend it with additional features:
- Email verification
- Password reset functionality
- Admin panel
- Policy document upload
- Payment integration
- Email notifications

## 📄 License

This project is created for educational purposes as part of Web Technology Lab experiments.

## 👨‍💻 Author

Created for Experiment 9 - DAR Lab, Web Technology Course

---

**Happy Coding! 🚀**

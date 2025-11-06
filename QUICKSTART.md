# 🚀 Quick Start Guide

## Start the Application in 3 Steps

### Step 1: Start MongoDB
```bash
# If using local MongoDB
sudo systemctl start mongod

# Verify it's running
sudo systemctl status mongod
```

### Step 2: Start Backend Server
```bash
# Navigate to server directory
cd server

# Install dependencies (first time only)
npm install

# Start the server
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### Step 3: Start Frontend Client
```bash
# Open a new terminal
# Navigate to client directory
cd client

# Install dependencies (first time only)
npm install

# Start React app
npm start
```

Browser will automatically open at `http://localhost:3000`

## ✅ Verify Installation

1. Open browser at `http://localhost:3000`
2. You should see the homepage
3. Click "Register" to create an account
4. After registration, you'll be redirected to the dashboard

## 🔧 Common Issues

**MongoDB not starting?**
```bash
# Install MongoDB (Ubuntu/Debian)
sudo apt-get install mongodb

# Or use MongoDB Atlas (cloud) and update MONGODB_URI in server/.env
```

**Port already in use?**
```bash
# Kill process on port 5000
sudo lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
sudo lsof -ti:3000 | xargs kill -9
```

**Dependencies not installing?**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📱 Test Credentials

After you register, you can test with these sample data:

**User Registration:**
- Name: John Doe
- Email: john@example.com
- Phone: 9876543210
- Password: password123
- Date of Birth: 1990-01-01

**Sample Policy:**
- Type: Health
- Name: Family Health Insurance
- Coverage Amount: 500000
- Premium: 5000
- Start Date: 2025-01-01
- End Date: 2026-01-01

## 🎯 What to Test

1. ✅ Register a new user
2. ✅ Login with credentials
3. ✅ Create a new insurance policy
4. ✅ Edit an existing policy
5. ✅ Delete a policy
6. ✅ Logout and login again

## 📞 Need Help?

Check the main README.md for detailed documentation!

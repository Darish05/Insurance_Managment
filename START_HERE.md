# 🚀 START HERE - Quick Navigation

## Welcome to the Insurance Policy Management System!

This is a complete MERN stack application with secure authentication.

---

## ⚡ Quick Start (Choose One)

### Option 1: Automated Setup (Recommended)
```bash
# Run the automated setup script
./setup.sh

# Check if everything is ready
./check-setup.sh

# Start MongoDB
sudo systemctl start mongod

# Start backend (Terminal 1)
cd server && npm run dev

# Start frontend (Terminal 2)
cd client && npm start
```

### Option 2: Manual Setup
See **[QUICKSTART.md](QUICKSTART.md)** for step-by-step instructions.

---

## 📚 Documentation Quick Links

### 🎯 For Students/First Time Users
1. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** ← Start here! Complete overview
2. **[QUICKSTART.md](QUICKSTART.md)** ← Get it running fast
3. **[README.md](README.md)** ← Full documentation

### 👨‍💻 For Developers
1. **[ARCHITECTURE.md](ARCHITECTURE.md)** ← System design & diagrams
2. **[API_TESTING.md](API_TESTING.md)** ← Test all endpoints
3. **[SECURITY.md](SECURITY.md)** ← Security implementation
4. **[FILE_TREE.md](FILE_TREE.md)** ← Complete file structure

### 📖 For Reference
- **[DOCS_INDEX.md](DOCS_INDEX.md)** ← All documentation index
- **[README.md](README.md)** ← Comprehensive guide

---

## 🎓 What You'll Learn

✅ User registration with password encryption  
✅ User login with JWT authentication  
✅ Protected routes (frontend + backend)  
✅ CRUD operations for insurance policies  
✅ React + Express + MongoDB integration  
✅ RESTful API design  
✅ Security best practices  

---

## 🏗️ Project Structure (Simplified)

```
Exp9/
├── 📚 Documentation (10 files)
│   ├── START_HERE.md (this file)
│   ├── PROJECT_SUMMARY.md (read this first!)
│   ├── QUICKSTART.md (3-step setup)
│   └── ... (more detailed docs)
│
├── 🖥️  server/ (Backend)
│   ├── controllers/ (business logic)
│   ├── models/ (database schemas)
│   ├── routes/ (API endpoints)
│   ├── middleware/ (authentication)
│   └── server.js
│
└── 💻 client/ (Frontend)
    ├── src/
    │   ├── components/ (UI components)
    │   ├── pages/ (Login, Register, Dashboard)
    │   ├── context/ (global state)
    │   └── utils/ (API calls)
    └── public/
```

---

## ✨ Key Features

🔐 **Secure Authentication**
- Password hashing with bcrypt
- JWT token-based auth
- Protected routes

📋 **Policy Management**
- Create, Read, Update, Delete policies
- Multiple insurance types
- Auto-generated policy numbers

🎨 **Modern UI**
- Responsive design
- Form validation
- Real-time error messages

---

## 🚦 Getting Started Checklist

- [ ] Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
- [ ] Run `./setup.sh` to install dependencies
- [ ] Start MongoDB: `sudo systemctl start mongod`
- [ ] Start backend: `cd server && npm run dev`
- [ ] Start frontend: `cd client && npm start`
- [ ] Open browser: `http://localhost:3000`
- [ ] Register a new user
- [ ] Create an insurance policy
- [ ] ✅ Done! You're ready to explore

---

## 🆘 Need Help?

### Common Issues
- **MongoDB not starting?** See [QUICKSTART.md](QUICKSTART.md) - Common Issues
- **Port already in use?** See [README.md](README.md) - Troubleshooting
- **Dependencies not installing?** Run `./check-setup.sh`

### Where to Find Answers
- Setup problems → [QUICKSTART.md](QUICKSTART.md)
- How it works → [ARCHITECTURE.md](ARCHITECTURE.md)
- API reference → [API_TESTING.md](API_TESTING.md)
- Security details → [SECURITY.md](SECURITY.md)

---

## 📊 Project Status

✅ **COMPLETE** - All features implemented and documented

**Created for**: Web Technology Lab - Experiment 9  
**Topic**: Secure User Authentication in MERN Stack  
**Application**: Online Insurance Policy Management  

---

## 🎯 Next Steps

1. **Run the application**: Follow Quick Start above
2. **Read the summary**: Open [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. **Test the features**: Register → Login → Create Policy
4. **Explore the code**: Check [FILE_TREE.md](FILE_TREE.md)
5. **Understand security**: Read [SECURITY.md](SECURITY.md)

---

## 📞 Support

- **Setup Help**: [QUICKSTART.md](QUICKSTART.md)
- **Full Docs**: [README.md](README.md)
- **All Docs**: [DOCS_INDEX.md](DOCS_INDEX.md)

---

**Ready to start? Run `./setup.sh` now!** 🚀

**Want to understand first? Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)!** 📚

# 🛡️ Insurance Policy Management System (Static Version)

A fully functional insurance policy management application that runs entirely in the browser without any backend. Perfect for deployment on **Render** as a static site!

## ✨ Features

### 🔐 Authentication
- ✅ User registration with validation
- ✅ Secure login system
- ✅ Pre-configured default user: **"darish"**
- ✅ Session persistence across page refreshes
- ✅ Protected routes

### 📋 Policy Management
- ✅ Create insurance policies
- ✅ View all your policies
- ✅ Edit existing policies
- ✅ Delete policies
- ✅ Auto-generated policy numbers
- ✅ Policy status tracking (Active, Pending, Expired)

### 🎯 Policy Types Supported
- Health Insurance
- Life Insurance
- Vehicle Insurance
- Home Insurance
- Travel Insurance
- Other

### 💾 Data Storage
- All data stored in browser's localStorage
- No database required
- Data persists across page refreshes
- Each browser/device maintains its own data

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Default Login Credentials

**Username (Email)**: `darish@example.com`  
**Password**: `darish123`

## 📦 Building for Production

```bash
cd client
npm run build
```

The production-ready files will be in `client/build/`

## 🌐 Deploy to Render

### Step 1: Prepare Your Repository
```bash
git add .
git commit -m "Static insurance policy app ready for deployment"
git push
```

### Step 2: Deploy on Render
1. Go to [https://render.com](https://render.com)
2. Sign up or login
3. Click "New +" → "Static Site"
4. Connect your GitHub repository
5. Configure:
   - **Name**: `insurance-policy-app` (or your choice)
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `client/build`
6. Click "Create Static Site"
7. Wait 2-5 minutes for deployment
8. Your app is live! 🎉

**Detailed deployment instructions**: See [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md)

## 📖 Documentation

- **[QUICKSTART_STATIC.md](./QUICKSTART_STATIC.md)** - Complete quick start guide
- **[RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md)** - Detailed Render deployment guide
- **[API_TESTING.md](./API_TESTING.md)** - Original API documentation (legacy)

## 🎮 Usage

### Login as Default User
1. Open the app
2. Click "Login"
3. Enter:
   - Email: `darish@example.com`
   - Password: `darish123`
4. Click "Login"

### Register New User
1. Click "Get Started - Register"
2. Fill in all required fields:
   - Full Name
   - Email
   - Phone Number (10 digits)
   - Date of Birth
   - Password (minimum 6 characters)
   - Confirm Password
   - Address (optional)
3. Click "Register"
4. You'll be logged in automatically!

### Create Insurance Policy
1. Login to your account
2. Click "Add New Policy"
3. Fill in the form:
   - **Policy Type**: Select from dropdown
   - **Policy Name**: e.g., "Family Health Plan"
   - **Coverage Amount**: e.g., 500000
   - **Premium**: Monthly premium, e.g., 5000
   - **Start Date**: Policy start date
   - **End Date**: Policy end date
   - **Description**: Optional notes
4. Click "Create Policy"

### Manage Policies
- **View**: All policies displayed in cards on dashboard
- **Edit**: Click "Edit" button on any policy
- **Delete**: Click "Delete" button (with confirmation)
- **Status**: Automatically calculated based on dates
  - 🟢 Active: Current date is between start and end dates
  - 🟡 Pending: Start date is in the future
  - 🔴 Expired: End date has passed

## 🗂️ Project Structure

```
Exp9_backup/
├── client/                      # React frontend (the only part needed!)
│   ├── public/
│   │   ├── index.html
│   │   └── _redirects          # For Render SPA routing
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js       # Navigation bar
│   │   │   └── PrivateRoute.js # Protected route wrapper
│   │   ├── context/
│   │   │   └── AuthContext.js  # Authentication logic (localStorage)
│   │   ├── pages/
│   │   │   ├── Dashboard.js    # Policy management dashboard
│   │   │   ├── Home.js         # Landing page
│   │   │   ├── Login.js        # Login page
│   │   │   └── Register.js     # Registration page
│   │   ├── utils/
│   │   │   └── api.js          # localStorage API (no backend!)
│   │   ├── App.js              # Main app component
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Styles
│   └── package.json
├── server/                      # NOT NEEDED (legacy backend)
├── QUICKSTART_STATIC.md         # Quick start guide
├── RENDER_DEPLOYMENT.md         # Render deployment guide
└── README.md                    # This file
```

## 🔧 Technology Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **localStorage API** - Data persistence
- **CSS3** - Styling

### No Backend Required!
- All authentication logic runs in browser
- All data stored in localStorage
- No server, no database, no API calls
- 100% static deployment

## 🎨 Key Components

### AuthContext
- Manages user authentication state
- Handles login/register/logout
- Stores user session in localStorage
- Provides authentication status to all components

### Dashboard
- Displays all user policies
- Create, edit, delete functionality
- Policy status indicators
- Responsive card layout

### Policy Features
- Auto-generated policy numbers (format: POL12345678123)
- Status calculation based on dates
- Support for 6 policy types
- Optional description field

## 🔒 Security Notes

⚠️ **Important**: This is a **demo/educational application**

- Passwords stored in plain text in localStorage
- No real authentication security
- Data visible in browser storage
- **NOT suitable for production use with real/sensitive data**

For production, you would need:
- Real backend with secure authentication
- Database for data storage
- Password encryption
- HTTPS
- JWT tokens
- API security

## 🌍 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Any browser with localStorage support

## 💡 Tips

### Data Persistence
- Data is stored per browser
- Each browser has separate data
- Incognito/Private mode data is cleared when window closes
- Use browser's Developer Tools → Application → Local Storage to view data

### Testing Multiple Users
- Open app in different browsers for different users
- Or use browser profiles
- Or use incognito + regular windows

### Clearing Data
To reset the app completely:
1. Open browser Developer Tools (F12)
2. Go to Application → Local Storage
3. Delete all items
4. Refresh the page

## 🐛 Troubleshooting

### Can't login as "darish"
- Email: `darish@example.com` (not just "darish")
- Password: `darish123`
- If still issues, clear localStorage and refresh

### Policies not showing
- Make sure you're logged in
- Refresh the page
- Check browser console (F12) for errors

### Build errors
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📊 Cost

**FREE!** 💰
- No backend = No server costs
- No database = No database costs
- Static hosting on Render is completely free
- Perfect for demos, portfolios, and learning

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useContext)
- React Router for SPA routing
- localStorage for client-side data persistence
- Context API for state management
- Form validation
- Protected routes
- CRUD operations
- Responsive design

## 📝 License

This is an educational project. Feel free to use, modify, and learn from it!

## 🙏 Credits

Built as a demonstration of:
- Full-stack architecture converted to static app
- localStorage as a database alternative
- Client-side authentication simulation
- React best practices

## 🚀 Future Enhancements

Want to make it production-ready?
1. Add real backend (Node.js/Express)
2. Connect to database (MongoDB/PostgreSQL)
3. Implement JWT authentication
4. Add password encryption (bcrypt)
5. Enable data sync across devices
6. Add file uploads for policy documents
7. Implement email notifications
8. Add export to PDF feature
9. Multi-language support

## 📞 Support

If you encounter issues:
1. Check [QUICKSTART_STATIC.md](./QUICKSTART_STATIC.md)
2. Review [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md)
3. Check browser console for errors
4. Verify you're using a modern browser

---

**Ready to deploy?** Follow the instructions in [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md)

**Need help getting started?** Check [QUICKSTART_STATIC.md](./QUICKSTART_STATIC.md)

---

Made with ❤️ for learning and demonstration purposes

🎉 **Enjoy your static insurance policy management app!**

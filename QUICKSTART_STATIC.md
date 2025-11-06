# Quick Start Guide - Static Insurance Policy App

## 🚀 Running Locally

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open browser**
   - The app will automatically open at `http://localhost:3000`
   - Or manually navigate to `http://localhost:3000`

## 👤 Login Credentials

### Default User (Pre-configured)
- **Email**: `darish@example.com`
- **Password**: `darish123`

### Or Register New Account
- Click "Get Started - Register"
- Fill in all required fields
- You'll be logged in automatically after registration

## 🎯 Testing the App

### 1. Login as "darish"
```
Email: darish@example.com
Password: darish123
```

### 2. Create a Policy
- Click "Add New Policy" button
- Fill in the form:
  - Policy Type: Health Insurance
  - Policy Name: Family Health Plan
  - Coverage Amount: 500000
  - Premium: 5000
  - Start Date: Today's date
  - End Date: One year from today
  - Description: (optional)
- Click "Create Policy"

### 3. View Your Policies
- All policies are displayed in cards
- See policy details, status (Active/Pending/Expired)
- Auto-generated policy numbers

### 4. Edit a Policy
- Click "Edit" button on any policy card
- Modify any fields
- Click "Update Policy"

### 5. Delete a Policy
- Click "Delete" button on any policy card
- Confirm the deletion

### 6. Register New User
- Logout from "darish" account
- Click "Get Started - Register"
- Create a new account
- Login with new credentials
- Create policies (data is separate for each user)

## 📦 Build for Production

```bash
cd client
npm run build
```

The production-ready files will be in `client/build` directory.

## 🌐 Deploy to Render

See [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy
1. Push code to GitHub
2. Go to https://render.com
3. Create "New Static Site"
4. Connect repository
5. Set:
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `client/build`
6. Deploy!

## 🔑 Key Features

✅ **No Backend Required** - Fully static, runs in browser  
✅ **localStorage Persistence** - Data survives page refreshes  
✅ **Pre-configured User** - "darish" ready to use  
✅ **User Registration** - Create unlimited new accounts  
✅ **Full CRUD** - Create, Read, Update, Delete policies  
✅ **Policy Types** - Health, Life, Vehicle, Home, Travel, Other  
✅ **Auto Policy Numbers** - Generated automatically  
✅ **Status Tracking** - Active, Pending, Expired (based on dates)  

## 📱 Responsive Design

Works perfectly on:
- Desktop computers
- Laptops
- Tablets
- Mobile phones

## ⚠️ Important Notes

1. **Data Storage**: All data is stored in browser's localStorage
2. **Per-Browser**: Each browser has its own data
3. **Not Shared**: Data doesn't sync across devices
4. **Demo Purpose**: Not for production use with sensitive data
5. **Clear Data**: Clearing browser data will reset everything

## 🛠️ Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Can't login
- Check email: `darish@example.com`
- Check password: `darish123`
- Or register a new account

### Policies not showing
- Make sure you're logged in
- Refresh the page
- Check browser console for errors

### Build fails
```bash
# Make sure you're in client directory
cd client

# Install dependencies
npm install

# Try building again
npm run build
```

## 📞 Support

If you encounter any issues:
1. Check the browser console for errors (F12 → Console)
2. Verify you're using a modern browser
3. Make sure JavaScript is enabled
4. Try clearing localStorage and starting fresh

## 🎉 Enjoy!

Your insurance policy management system is ready to use. Start by logging in as "darish" or register your own account!

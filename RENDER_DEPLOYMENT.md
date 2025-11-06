# Deploy to Render - Static Site

This project is now configured as a **static React application** that runs entirely in the browser without any backend. All data is stored in localStorage.

## Pre-configured Features

### Default User
- **Email**: `darish@example.com`
- **Password**: `darish123`
- **Name**: `darish`

### Functionality
- ✅ User registration (new users can register)
- ✅ User login (including default user "darish")
- ✅ Create, read, update, delete insurance policies
- ✅ All data persists in browser localStorage
- ✅ No backend required!

## Deployment Steps on Render

### Option 1: Deploy from GitHub

1. **Push your code to GitHub** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Static insurance policy app"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Login to Render**
   - Go to https://render.com
   - Sign up or login with your GitHub account

3. **Create New Static Site**
   - Click "New +" button
   - Select "Static Site"
   - Connect your GitHub repository
   - Select the repository containing this project

4. **Configure Build Settings**
   - **Name**: `insurance-policy-app` (or your preferred name)
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `client/build`

5. **Environment Variables** (Optional)
   - None required for this static app

6. **Deploy**
   - Click "Create Static Site"
   - Wait for the build to complete (2-5 minutes)
   - Your app will be live at `https://your-app-name.onrender.com`

### Option 2: Manual Deployment

1. **Build the app locally**
   ```bash
   cd client
   npm install
   npm run build
   ```

2. **Deploy the build folder**
   - Create a new Static Site on Render
   - Upload the `client/build` folder contents
   - Configure the publish directory as `build`

## Important Notes

### SPA Routing
The `_redirects` file is configured to handle React Router properly:
```
/* /index.html 200
```

This ensures all routes are handled by React Router, not the server.

### Data Persistence
- All data is stored in browser's localStorage
- Data persists across page refreshes
- Clearing browser data will reset the application
- Each browser/device has its own data

### Testing Locally

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Usage Instructions

### For Default User (darish)
1. Go to the deployed site
2. Click "Login"
3. Enter:
   - Email: `darish@example.com`
   - Password: `darish123`
4. Access the dashboard and create policies

### For New Users
1. Go to the deployed site
2. Click "Get Started - Register"
3. Fill in the registration form
4. After successful registration, you'll be logged in automatically
5. Create and manage your insurance policies

## Features Available

### Authentication
- User registration with validation
- User login with credentials
- Logout functionality
- Session persistence (stays logged in after page refresh)

### Policy Management
- Create new insurance policies
- View all your policies
- Edit existing policies
- Delete policies
- Policy types: Health, Life, Vehicle, Home, Travel, Other
- Auto-generated policy numbers
- Policy status tracking (Active, Pending, Expired)

### Data Fields
- Policy Type
- Policy Name
- Coverage Amount
- Premium (monthly)
- Start Date
- End Date
- Description (optional)

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with localStorage support

## Troubleshooting

### Issue: Cannot login
- **Solution**: Make sure you're using the correct credentials
  - Default user: `darish@example.com` / `darish123`
  - Or register a new account

### Issue: Data disappeared
- **Solution**: Check if browser data was cleared
- Each browser stores its own data
- Incognito/Private mode data is cleared when the window closes

### Issue: Policies not showing
- **Solution**: Make sure you're logged in
- Refresh the page
- Check browser console for errors

### Issue: Build fails on Render
- **Solution**: Ensure all dependencies are in package.json
- Check the build command is correct
- Verify the publish directory is set to `client/build`

## Cost
- **FREE** on Render's free tier
- No backend, no database costs
- Static sites are completely free on Render

## Limitations
- Data is per-browser (not shared across devices)
- No real authentication security (for demo/testing only)
- Data can be cleared if browser storage is cleared
- Not suitable for production use with sensitive data

## Future Enhancements (Optional)
If you want to add a real backend later:
- Connect to a real database (MongoDB, PostgreSQL)
- Implement proper JWT authentication
- Add cloud storage for data persistence
- Enable data sync across devices
- Add real security features

---

**Deployed Successfully!** Your insurance policy management app is now live and accessible from anywhere! 🎉

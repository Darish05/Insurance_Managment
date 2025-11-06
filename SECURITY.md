# Insurance Policy Management System - Security Features

## 🔐 Authentication Implementation

### 1. Password Security

**Hashing Algorithm: bcryptjs**
- Salt rounds: 10
- One-way hashing (cannot be reversed)
- Unique salt for each password
- Prevents rainbow table attacks

```javascript
// User model (server/models/User.js)
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
```

### 2. JWT Token Authentication

**Token Configuration:**
- Secret: Configurable via environment variable
- Expiration: 7 days (configurable)
- Payload: User ID only (minimal data)
- Algorithm: HS256

```javascript
// Token generation (server/controllers/authController.js)
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};
```

### 3. Protected Routes

**Backend Protection:**
```javascript
// Middleware (server/middleware/auth.js)
exports.protect = async (req, res, next) => {
  // Extract token from Authorization header
  // Verify token validity
  // Attach user to request object
  // Proceed to next middleware
};
```

**Frontend Protection:**
```javascript
// PrivateRoute component
<Route 
  path="/dashboard" 
  element={
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  } 
/>
```

## 🛡️ Input Validation

### Server-Side Validation

**Using express-validator:**

```javascript
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Min 6 characters'),
  body('phone').matches(/^[0-9]{10}$/).withMessage('10-digit phone number')
];
```

### Client-Side Validation

**React form validation:**
- Real-time validation on input change
- Custom validation functions
- Error message display
- Prevents invalid form submission

## 🔒 Security Best Practices Implemented

### 1. Password Policy
- Minimum 6 characters
- Never stored in plain text
- Never returned in API responses
- Password field excluded from queries by default

### 2. Token Management
- Tokens stored in localStorage
- Automatic token inclusion in API requests
- Token verification on every protected route
- Automatic logout on token expiration

### 3. CORS Configuration
```javascript
app.use(cors()); // Configured for security
```

### 4. MongoDB Security
- Mongoose schema validation
- Protection against injection attacks
- Unique email constraint
- Field-level validation

### 5. Error Handling
- Generic error messages for security
- No sensitive data in error responses
- Different messages for dev/production
- Proper HTTP status codes

## 🚨 Common Security Threats & Mitigations

| Threat | Mitigation |
|--------|------------|
| SQL Injection | Using MongoDB + Mongoose (NoSQL) |
| XSS Attacks | React's built-in XSS protection |
| CSRF | JWT tokens (stateless auth) |
| Brute Force | Password complexity requirements |
| Session Hijacking | Short-lived JWT tokens |
| Data Exposure | Selective field returns |

## 🔍 Authentication Flow

### Registration Flow
```
1. User submits registration form
2. Client validates input
3. Request sent to /api/auth/register
4. Server validates input (express-validator)
5. Check if email already exists
6. Hash password with bcrypt
7. Create user in MongoDB
8. Generate JWT token
9. Return token + user data
10. Client stores token in localStorage
11. Redirect to dashboard
```

### Login Flow
```
1. User submits login credentials
2. Client validates input
3. Request sent to /api/auth/login
4. Server finds user by email
5. Compare password with bcrypt
6. Check if user is active
7. Generate JWT token
8. Return token + user data
9. Client stores token in localStorage
10. Redirect to dashboard
```

### Protected Route Access
```
1. User requests protected resource
2. Client attaches token to request header
3. Server middleware extracts token
4. Verify token with JWT secret
5. Decode token to get user ID
6. Fetch user from database
7. Attach user to request object
8. Proceed to route handler
9. Return requested resource
```

## 📊 Token Structure

**JWT Token Composition:**

```
Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload:
{
  "id": "user_id_here",
  "iat": 1234567890,
  "exp": 1234567890
}

Signature:
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  JWT_SECRET
)
```

## 🔐 Environment Variables Security

**Never commit to Git:**
- `.env` files in `.gitignore`
- Separate configs for dev/prod
- Strong, random JWT_SECRET
- Secure MongoDB credentials

**Production Checklist:**
- [ ] Change JWT_SECRET to strong random string
- [ ] Use HTTPS for all communications
- [ ] Set secure cookie flags (if using cookies)
- [ ] Enable rate limiting
- [ ] Add helmet.js for security headers
- [ ] Implement refresh tokens
- [ ] Add email verification
- [ ] Enable MongoDB authentication
- [ ] Use environment-based configs
- [ ] Implement logging and monitoring

## 🎓 Learning Outcomes

After implementing this authentication system, you understand:

1. **Password Hashing**: Why and how to hash passwords
2. **JWT Tokens**: Stateless authentication mechanism
3. **Middleware**: Request processing pipeline
4. **Protected Routes**: Authorization vs Authentication
5. **Input Validation**: Client and server-side validation
6. **Security Headers**: CORS, content-type, etc.
7. **Error Handling**: Secure error responses
8. **Token Management**: Storage and transmission
9. **User Sessions**: Managing user state
10. **Database Security**: Schema validation and constraints

## 📚 Further Enhancements

Consider adding:
- Two-factor authentication (2FA)
- Password reset via email
- Email verification
- OAuth integration (Google, Facebook)
- Refresh token mechanism
- Rate limiting for login attempts
- Account lockout after failed attempts
- Security audit logging
- Role-based access control (RBAC)
- IP whitelisting

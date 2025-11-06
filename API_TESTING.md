# API Testing Guide

## 🧪 Testing the API with cURL or Postman

### Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### 1. Register a New User

**Endpoint:** `POST /auth/register`

**cURL:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210",
    "dateOfBirth": "1990-01-01",
    "address": {
      "street": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "zipCode": "400001"
    }
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user"
  }
}
```

---

### 2. Login User

**Endpoint:** `POST /auth/login`

**cURL:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user"
  }
}
```

---

### 3. Get Current User Profile

**Endpoint:** `GET /auth/me`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "success": true,
  "user": {
    "_id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "address": {
      "street": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "zipCode": "400001",
      "country": "India"
    },
    "role": "user",
    "isActive": true,
    "createdAt": "2025-11-06T10:30:00.000Z"
  }
}
```

---

### 4. Update User Profile

**Endpoint:** `PUT /auth/profile`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "phone": "9999999999",
    "address": {
      "street": "456 New St",
      "city": "Delhi",
      "state": "Delhi",
      "zipCode": "110001"
    }
  }'
```

---

## Policy Endpoints

### 5. Get All Policies

**Endpoint:** `GET /policies`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X GET http://localhost:5000/api/policies \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "success": true,
  "count": 2,
  "policies": [
    {
      "_id": "65xyz789abc123def",
      "user": "65abc123def456789",
      "policyNumber": "POL-12345678-9012",
      "policyType": "Health",
      "policyName": "Family Health Insurance",
      "coverageAmount": 500000,
      "premium": 5000,
      "startDate": "2025-01-01T00:00:00.000Z",
      "endDate": "2026-01-01T00:00:00.000Z",
      "status": "Active",
      "description": "Comprehensive family health coverage",
      "createdAt": "2025-11-06T10:35:00.000Z"
    }
  ]
}
```

---

### 6. Create New Policy

**Endpoint:** `POST /policies`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X POST http://localhost:5000/api/policies \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "policyType": "Health",
    "policyName": "Family Health Insurance",
    "coverageAmount": 500000,
    "premium": 5000,
    "startDate": "2025-01-01",
    "endDate": "2026-01-01",
    "description": "Comprehensive family health coverage"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Policy created successfully",
  "policy": {
    "_id": "65xyz789abc123def",
    "user": "65abc123def456789",
    "policyNumber": "POL-12345678-9012",
    "policyType": "Health",
    "policyName": "Family Health Insurance",
    "coverageAmount": 500000,
    "premium": 5000,
    "startDate": "2025-01-01T00:00:00.000Z",
    "endDate": "2026-01-01T00:00:00.000Z",
    "status": "Pending",
    "description": "Comprehensive family health coverage",
    "createdAt": "2025-11-06T10:35:00.000Z"
  }
}
```

---

### 7. Get Single Policy

**Endpoint:** `GET /policies/:id`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X GET http://localhost:5000/api/policies/65xyz789abc123def \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 8. Update Policy

**Endpoint:** `PUT /policies/:id`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X PUT http://localhost:5000/api/policies/65xyz789abc123def \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Active",
    "premium": 5500,
    "description": "Updated coverage details"
  }'
```

---

### 9. Delete Policy

**Endpoint:** `DELETE /policies/:id`

**Requires:** Authentication Token

**cURL:**
```bash
curl -X DELETE http://localhost:5000/api/policies/65xyz789abc123def \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Policy deleted successfully"
}
```

---

## 📝 Postman Collection

### Import to Postman

1. Create a new collection: "Insurance Policy API"
2. Add environment variables:
   - `base_url`: http://localhost:5000/api
   - `token`: (will be set after login)

3. Create requests for each endpoint
4. Set authorization type to "Bearer Token"
5. Use `{{token}}` variable for authentication

### Environment Setup in Postman

```json
{
  "base_url": "http://localhost:5000/api",
  "token": "",
  "user_email": "john@example.com",
  "user_password": "password123"
}
```

---

## 🧪 Test Scenarios

### Scenario 1: Complete User Journey

```bash
# 1. Register
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123","phone":"1234567890","dateOfBirth":"1990-01-01"}' \
  | jq -r '.token')

# 2. Create Policy
curl -X POST http://localhost:5000/api/policies \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"policyType":"Health","policyName":"Test Policy","coverageAmount":100000,"premium":1000,"startDate":"2025-01-01","endDate":"2026-01-01"}'

# 3. Get All Policies
curl -X GET http://localhost:5000/api/policies \
  -H "Authorization: Bearer $TOKEN"
```

### Scenario 2: Error Testing

**Invalid Email:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"invalid-email","password":"test123"}'
```

**Missing Token:**
```bash
curl -X GET http://localhost:5000/api/policies
```

**Invalid Token:**
```bash
curl -X GET http://localhost:5000/api/policies \
  -H "Authorization: Bearer invalid_token_here"
```

---

## 📊 Response Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | Successful GET, PUT |
| 201 | Created | User registered, Policy created |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Not authorized for resource |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Database connection issue |

---

## 🔍 Debugging Tips

1. **Check if server is running:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **View request/response headers:**
   ```bash
   curl -v http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test123"}'
   ```

3. **Pretty print JSON response:**
   ```bash
   curl http://localhost:5000/api/policies \
     -H "Authorization: Bearer $TOKEN" | jq
   ```

4. **Save token to file:**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test123"}' \
     | jq -r '.token' > token.txt
   
   # Use saved token
   TOKEN=$(cat token.txt)
   ```

---

Happy Testing! 🚀

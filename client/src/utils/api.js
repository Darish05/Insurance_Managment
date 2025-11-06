// Static API implementation using localStorage
// No backend required - all data is stored in browser's localStorage

// Helper function to generate policy number
const generatePolicyNumber = () => {
  const prefix = 'POL';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
};

// Helper function to determine policy status based on dates
const getPolicyStatus = (startDate, endDate) => {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (now < start) return 'Pending';
  if (now > end) return 'Expired';
  return 'Active';
};

// Helper function to get current user ID
const getCurrentUserId = () => {
  const user = localStorage.getItem('user');
  if (user) {
    return JSON.parse(user).id;
  }
  return null;
};

// Simulate async operation
const simulateAsync = (data, delay = 300) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data });
    }, delay);
  });
};

// Auth API calls (now using localStorage)
export const authAPI = {
  register: async (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email exists
    if (users.find(u => u.email === userData.email)) {
      return Promise.reject({
        response: {
          data: { message: 'Email already registered' }
        }
      });
    }
    
    const newUser = {
      id: Date.now().toString(),
      ...userData
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const token = btoa(newUser.email + ':' + Date.now());
    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    
    return simulateAsync({ token, user: userWithoutPassword });
  },
  
  login: async (credentials) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      u => u.email === credentials.email && u.password === credentials.password
    );
    
    if (!user) {
      return Promise.reject({
        response: {
          data: { message: 'Invalid email or password' }
        }
      });
    }
    
    const token = btoa(user.email + ':' + Date.now());
    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;
    
    return simulateAsync({ token, user: userWithoutPassword });
  },
  
  getProfile: async () => {
    const user = localStorage.getItem('user');
    if (!user) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    return simulateAsync({ user: JSON.parse(user) });
  },
  
  updateProfile: async (userData) => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      return Promise.reject({
        response: { data: { message: 'User not found' } }
      });
    }
    
    users[userIndex] = { ...users[userIndex], ...userData };
    localStorage.setItem('users', JSON.stringify(users));
    
    const updatedUser = { ...users[userIndex] };
    delete updatedUser.password;
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    return simulateAsync({ user: updatedUser });
  }
};

// Policy API calls (now using localStorage)
export const policyAPI = {
  getAllPolicies: async () => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const allPolicies = JSON.parse(localStorage.getItem('policies') || '[]');
    const userPolicies = allPolicies.filter(p => p.userId === userId);
    
    return simulateAsync({ policies: userPolicies });
  },
  
  getPolicy: async (id) => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const allPolicies = JSON.parse(localStorage.getItem('policies') || '[]');
    const policy = allPolicies.find(p => p._id === id && p.userId === userId);
    
    if (!policy) {
      return Promise.reject({
        response: { data: { message: 'Policy not found' } }
      });
    }
    
    return simulateAsync({ policy });
  },
  
  createPolicy: async (policyData) => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const allPolicies = JSON.parse(localStorage.getItem('policies') || '[]');
    
    const newPolicy = {
      _id: Date.now().toString(),
      userId: userId,
      policyNumber: generatePolicyNumber(),
      ...policyData,
      coverageAmount: Number(policyData.coverageAmount),
      premium: Number(policyData.premium),
      status: getPolicyStatus(policyData.startDate, policyData.endDate),
      createdAt: new Date().toISOString()
    };
    
    allPolicies.push(newPolicy);
    localStorage.setItem('policies', JSON.stringify(allPolicies));
    
    return simulateAsync({ policy: newPolicy });
  },
  
  updatePolicy: async (id, policyData) => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const allPolicies = JSON.parse(localStorage.getItem('policies') || '[]');
    const policyIndex = allPolicies.findIndex(p => p._id === id && p.userId === userId);
    
    if (policyIndex === -1) {
      return Promise.reject({
        response: { data: { message: 'Policy not found' } }
      });
    }
    
    const updatedPolicy = {
      ...allPolicies[policyIndex],
      ...policyData,
      coverageAmount: Number(policyData.coverageAmount),
      premium: Number(policyData.premium),
      status: getPolicyStatus(policyData.startDate, policyData.endDate),
      updatedAt: new Date().toISOString()
    };
    
    allPolicies[policyIndex] = updatedPolicy;
    localStorage.setItem('policies', JSON.stringify(allPolicies));
    
    return simulateAsync({ policy: updatedPolicy });
  },
  
  deletePolicy: async (id) => {
    const userId = getCurrentUserId();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } }
      });
    }
    
    const allPolicies = JSON.parse(localStorage.getItem('policies') || '[]');
    const policyIndex = allPolicies.findIndex(p => p._id === id && p.userId === userId);
    
    if (policyIndex === -1) {
      return Promise.reject({
        response: { data: { message: 'Policy not found' } }
      });
    }
    
    allPolicies.splice(policyIndex, 1);
    localStorage.setItem('policies', JSON.stringify(allPolicies));
    
    return simulateAsync({ message: 'Policy deleted successfully' });
  }
};

const api = { authAPI, policyAPI };

export default api;

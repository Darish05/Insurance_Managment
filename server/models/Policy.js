const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  policyNumber: {
    type: String,
    required: true,
    unique: true
  },
  policyType: {
    type: String,
    required: [true, 'Please specify policy type'],
    enum: ['Health', 'Life', 'Vehicle', 'Home', 'Travel', 'Other']
  },
  policyName: {
    type: String,
    required: [true, 'Please provide policy name']
  },
  coverageAmount: {
    type: Number,
    required: [true, 'Please specify coverage amount']
  },
  premium: {
    type: Number,
    required: [true, 'Please specify premium amount']
  },
  startDate: {
    type: Date,
    required: [true, 'Please provide start date']
  },
  endDate: {
    type: Date,
    required: [true, 'Please provide end date']
  },
  status: {
    type: String,
    enum: ['Active', 'Pending', 'Expired', 'Cancelled'],
    default: 'Pending'
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Generate policy number before saving
policySchema.pre('save', async function(next) {
  if (!this.policyNumber) {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.policyNumber = `POL-${timestamp}-${random}`;
  }
  next();
});

module.exports = mongoose.model('Policy', policySchema);

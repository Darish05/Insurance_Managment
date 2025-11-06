const Policy = require('../models/Policy');
const { validationResult } = require('express-validator');

// @desc    Get all policies for logged in user
// @route   GET /api/policies
// @access  Private
exports.getPolicies = async (req, res) => {
  try {
    const policies = await Policy.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: policies.length,
      policies
    });
  } catch (error) {
    console.error('Get policies error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching policies',
      error: error.message 
    });
  }
};

// @desc    Get single policy
// @route   GET /api/policies/:id
// @access  Private
exports.getPolicy = async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({ 
        success: false, 
        message: 'Policy not found' 
      });
    }

    // Check if policy belongs to user
    if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to access this policy' 
      });
    }

    res.status(200).json({
      success: true,
      policy
    });
  } catch (error) {
    console.error('Get policy error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching policy',
      error: error.message 
    });
  }
};

// @desc    Create new policy
// @route   POST /api/policies
// @access  Private
exports.createPolicy = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const policyData = {
      ...req.body,
      user: req.user.id
    };

    const policy = await Policy.create(policyData);

    res.status(201).json({
      success: true,
      message: 'Policy created successfully',
      policy
    });
  } catch (error) {
    console.error('Create policy error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating policy',
      error: error.message 
    });
  }
};

// @desc    Update policy
// @route   PUT /api/policies/:id
// @access  Private
exports.updatePolicy = async (req, res) => {
  try {
    let policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({ 
        success: false, 
        message: 'Policy not found' 
      });
    }

    // Check if policy belongs to user
    if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to update this policy' 
      });
    }

    policy = await Policy.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Policy updated successfully',
      policy
    });
  } catch (error) {
    console.error('Update policy error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating policy',
      error: error.message 
    });
  }
};

// @desc    Delete policy
// @route   DELETE /api/policies/:id
// @access  Private
exports.deletePolicy = async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({ 
        success: false, 
        message: 'Policy not found' 
      });
    }

    // Check if policy belongs to user
    if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to delete this policy' 
      });
    }

    await policy.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Policy deleted successfully'
    });
  } catch (error) {
    console.error('Delete policy error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting policy',
      error: error.message 
    });
  }
};

const express = require('express');
const router = express.Router();
const { 
  createComplaint, 
  getMyComplaints, 
  getComplaints, 
  updateComplaintStatus 
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createComplaint)
  .get(protect, admin, getComplaints);

router.get('/my', protect, getMyComplaints);
router.put('/:id/status', protect, admin, updateComplaintStatus);

module.exports = router;

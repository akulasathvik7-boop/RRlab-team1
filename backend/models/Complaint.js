const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  category: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  attachments: [{ type: String }],
  status: { 
    type: String, 
    enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'], 
    default: 'Pending' 
  },
  resolutionNotes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);

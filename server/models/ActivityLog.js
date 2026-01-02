const mongoose = require('mongoose');

const activityLogSchema = mongoose.Schema({
  action: { type: String, required: true }, // e.g., 'CREATE', 'UPDATE', 'DELETE'
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  oldStatus: { type: String },
  newStatus: { type: String },
  details: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);

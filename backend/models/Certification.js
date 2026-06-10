const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  certificateName: {
    type: String,
    required: [true, 'Certificate name is required'],
    trim: true,
  },
  organization: {
    type: String,
    required: [true, 'Issuing organization is required'],
    trim: true,
  },
  issueDate: {
    type: Date,
    required: [true, 'Issue date is required'],
  },
  expiryDate: {
    type: Date,
    default: null,
  },
  credentialId: {
    type: String,
    trim: true,
    default: '',
  },
  verificationLink: {
    type: String,
    trim: true,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    enum: ['cloud', 'programming', 'database', 'design', 'other'],
    default: 'other',
  },
}, { timestamps: true });

module.exports = mongoose.model('Certification', certificationSchema);

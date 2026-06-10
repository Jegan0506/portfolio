const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Achievement title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
  },
  category: {
    type: String,
    enum: ['award', 'hackathon', 'competition', 'internship', 'academic', 'other'],
    default: 'other',
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  organization: {
    type: String,
    trim: true,
    default: '',
  },
  link: {
    type: String,
    trim: true,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('Achievement', achievementSchema);

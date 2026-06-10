const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  longDescription: {
    type: String,
    trim: true,
  },
  technologies: {
    type: [String],
    required: [true, 'At least one technology is required'],
  },
  githubLink: {
    type: String,
    trim: true,
    default: '',
  },
  liveLink: {
    type: String,
    trim: true,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['completed', 'in-progress', 'archived'],
    default: 'completed',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    enum: ['web', 'mobile', 'desktop', 'ai-ml', 'other'],
    default: 'web',
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

// Index for search
projectSchema.index({ title: 'text', description: 'text', technologies: 'text' });

module.exports = mongoose.model('Project', projectSchema);

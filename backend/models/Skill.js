const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  skillName: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
    maxlength: [50, 'Skill name cannot exceed 50 characters'],
  },
  proficiencyLevel: {
    type: Number,
    required: [true, 'Proficiency level is required'],
    min: [0, 'Proficiency must be at least 0'],
    max: [100, 'Proficiency cannot exceed 100'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['programming', 'web', 'database', 'tools', 'soft-skills', 'other'],
  },
  icon: {
    type: String,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);

/**
 * Seed script — populates MongoDB with sample portfolio data.
 * Run: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Certification = require('./models/Certification');
const Achievement = require('./models/Achievement');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce application with payment integration, cart management, and admin dashboard.',
    longDescription: 'A comprehensive e-commerce solution built with the MERN stack. Features include user authentication, product catalog, shopping cart, Stripe payment integration, order management, and an admin panel for inventory control.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Redux'],
    githubLink: 'https://github.com/yourusername/ecommerce-platform',
    liveLink: 'https://ecommerce-demo.vercel.app',
    status: 'completed',
    featured: true,
    category: 'web',
    order: 1,
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat app powered by OpenAI GPT with context memory and multi-room support.',
    technologies: ['React', 'Socket.io', 'OpenAI API', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/yourusername/ai-chat',
    liveLink: 'https://ai-chat-demo.netlify.app',
    status: 'completed',
    featured: true,
    category: 'web',
    order: 2,
  },
  {
    title: 'Task Management System',
    description: 'Kanban-style project management tool with drag-and-drop, team collaboration, and deadline tracking.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    githubLink: 'https://github.com/yourusername/task-manager',
    liveLink: '',
    status: 'in-progress',
    featured: false,
    category: 'web',
    order: 3,
  },
  {
    title: 'Portfolio Website',
    description: 'This very portfolio — built with React, Node.js, and MongoDB.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    githubLink: 'https://github.com/yourusername/portfolio',
    liveLink: 'https://yourportfolio.vercel.app',
    status: 'completed',
    featured: false,
    category: 'web',
    order: 4,
  },
];

const skills = [
  // Programming Languages
  { skillName: 'Python', proficiencyLevel: 88, category: 'programming', order: 1 },
  { skillName: 'JavaScript', proficiencyLevel: 85, category: 'programming', order: 2 },
  { skillName: 'C / C++', proficiencyLevel: 80, category: 'programming', order: 3 },
  { skillName: 'Java', proficiencyLevel: 72, category: 'programming', order: 4 },
  // Web Development
  { skillName: 'React.js', proficiencyLevel: 85, category: 'web', order: 1 },
  { skillName: 'Node.js / Express', proficiencyLevel: 80, category: 'web', order: 2 },
  { skillName: 'HTML5 / CSS3', proficiencyLevel: 90, category: 'web', order: 3 },
  { skillName: 'Tailwind CSS', proficiencyLevel: 82, category: 'web', order: 4 },
  // Databases
  { skillName: 'MongoDB', proficiencyLevel: 78, category: 'database', order: 1 },
  { skillName: 'MySQL', proficiencyLevel: 75, category: 'database', order: 2 },
  { skillName: 'PostgreSQL', proficiencyLevel: 65, category: 'database', order: 3 },
  // Tools
  { skillName: 'Git / GitHub', proficiencyLevel: 85, category: 'tools', order: 1 },
  { skillName: 'Docker', proficiencyLevel: 60, category: 'tools', order: 2 },
  { skillName: 'VS Code', proficiencyLevel: 90, category: 'tools', order: 3 },
  // Soft Skills
  { skillName: 'Problem Solving', proficiencyLevel: 88, category: 'soft-skills', order: 1 },
  { skillName: 'Team Collaboration', proficiencyLevel: 85, category: 'soft-skills', order: 2 },
  { skillName: 'Communication', proficiencyLevel: 80, category: 'soft-skills', order: 3 },
];

const certifications = [
  {
    certificateName: 'AWS Cloud Practitioner',
    organization: 'Amazon Web Services',
    issueDate: new Date('2024-06-01'),
    credentialId: 'AWS-CP-2024-XXXXX',
    verificationLink: 'https://aws.amazon.com/verification',
    category: 'cloud',
  },
  {
    certificateName: 'Meta Front-End Developer',
    organization: 'Meta / Coursera',
    issueDate: new Date('2024-03-15'),
    credentialId: 'META-FE-2024',
    verificationLink: 'https://coursera.org/verify/professional-cert',
    category: 'programming',
  },
  {
    certificateName: 'MongoDB Associate Developer',
    organization: 'MongoDB University',
    issueDate: new Date('2023-11-10'),
    credentialId: 'MDB-ASSOC-2023',
    verificationLink: 'https://university.mongodb.com/verify',
    category: 'database',
  },
];

const achievements = [
  {
    title: '1st Place — National Hackathon 2024',
    description: 'Won first prize among 150+ teams for building a real-time disaster response coordination platform using React, Node.js, and ML-based triage.',
    category: 'hackathon',
    date: new Date('2024-02-20'),
    organization: 'IIT Madras TechFest',
  },
  {
    title: 'Smart India Hackathon Finalist',
    description: 'Selected as one of the top 10 finalists out of 500+ national teams for developing an AI-powered water quality monitoring system.',
    category: 'hackathon',
    date: new Date('2023-12-05'),
    organization: 'Government of India',
  },
  {
    title: 'Dean\'s List — Academic Excellence',
    description: 'Recognized on the Dean\'s List for maintaining a GPA above 9.0 across four consecutive semesters.',
    category: 'academic',
    date: new Date('2024-05-01'),
    organization: 'Anna University',
  },
  {
    title: 'Full-Stack Developer Intern',
    description: 'Completed a 3-month internship at a product startup, contributing to production React components and REST API development used by 10,000+ users.',
    category: 'internship',
    date: new Date('2023-08-31'),
    organization: 'TechCorp Solutions',
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅  Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Project.deleteMany(),
      Skill.deleteMany(),
      Certification.deleteMany(),
      Achievement.deleteMany(),
    ]);
    console.log('🗑   Cleared existing data');

    // Insert seed data
    await Project.insertMany(projects);
    await Skill.insertMany(skills);
    await Certification.insertMany(certifications);
    await Achievement.insertMany(achievements);

    console.log('🌱  Database seeded successfully!');
    console.log(`   📁  ${projects.length} projects`);
    console.log(`   🛠   ${skills.length} skills`);
    console.log(`   🏅  ${certifications.length} certifications`);
    console.log(`   🏆  ${achievements.length} achievements`);
  } catch (error) {
    console.error('❌  Seed error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();

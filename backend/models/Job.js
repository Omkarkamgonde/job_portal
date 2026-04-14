const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  description: { type: String, required: [true, 'Description is required'], trim: true },
  qualifications: { type: String, required: [true, 'Qualifications are required'], trim: true },
  responsibilities: { type: String, required: [true, 'Responsibilities are required'], trim: true },
  location: { type: String, required: [true, 'Location is required'], trim: true },
  salary: { type: String, required: [true, 'Salary is required'], trim: true },
  employerId: { type: String, required: [true, 'Employer ID is required'], trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
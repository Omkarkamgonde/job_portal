const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

function getMissingFields(body) {
  const requiredFields = [
    'title',
    'description',
    'qualifications',
    'responsibilities',
    'location',
    'salary',
    'employerId'
  ];

  return requiredFields.filter(field => !body[field] || String(body[field]).trim() === '');
}

router.post('/', async (req, res) => {
  try {
    const missingFields = getMissingFields(req.body);

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: 'Please fill all required fields',
        missingFields,
        exampleBody: {
          title: 'Node.js Developer',
          description: 'Build backend APIs',
          qualifications: 'BCA/MCA or experience',
          responsibilities: 'Develop and maintain APIs',
          location: 'Pune',
          salary: '5 LPA - 8 LPA',
          employerId: 'EMP001'
        }
      });
    }

    const job = new Job({
      title: req.body.title,
      description: req.body.description,
      qualifications: req.body.qualifications,
      responsibilities: req.body.responsibilities,
      location: req.body.location,
      salary: req.body.salary,
      employerId: req.body.employerId
    });

    const savedJob = await job.save();

    res.status(201).json({
      message: 'Job created successfully',
      data: savedJob
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating job',
      error: error.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching jobs',
      error: error.message
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching job',
      error: error.message
    });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const missingFields = getMissingFields(req.body);

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: 'Please fill all required fields before update',
        missingFields
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        description: req.body.description,
        qualifications: req.body.qualifications,
        responsibilities: req.body.responsibilities,
        location: req.body.location,
        salary: req.body.salary,
        employerId: req.body.employerId
      },
      { new: true, runValidators: true }
    );

    if (!updatedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json({
      message: 'Job updated successfully',
      data: updatedJob
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating job',
      error: error.message
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting job',
      error: error.message
    });
  }
});

module.exports = router;
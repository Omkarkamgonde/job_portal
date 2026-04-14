const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jobRoutes = require('./routes/jobRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Updated Job API is running');
});

app.use('/api/jobs', jobRoutes);

const PORT = 5000;

mongoose.connect('mongodb://127.0.0.1:27017/jobportal')
  .then(() => {
    console.log('DB Connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
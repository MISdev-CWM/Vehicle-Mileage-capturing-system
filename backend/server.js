require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const FuelUsageBatch = require('./models/FuelUsageBatch');
const { startMonthlyMileageReminder } = require('./utils/monthlyMileageReminder');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/users', require('./routes/users'));
app.use('/api/vehicles', require('./routes/vehicles'));
app.use('/api/company-drivers', require('./routes/companyDrivers'));
app.use('/api/divisions', require('./routes/divisions'));
app.use('/api/readings', require('./routes/readings'));
app.use('/api/fuel-usage', require('./routes/fuelUsage'));

// Health check route
app.get('/api/health', (req, res) => {
  const missingCloudinaryConfiguration = [
    !process.env.CLOUDINARY_CLOUD_NAME && 'CLOUDINARY_CLOUD_NAME',
    !process.env.CLOUDINARY_API_KEY && 'CLOUDINARY_API_KEY',
    !process.env.CLOUDINARY_API_SECRET && 'CLOUDINARY_API_SECRET'
  ].filter(Boolean);

  res.json({ 
    status: 'OK',
    imageStorage: 'Cloudinary',
    cloudinaryConfigured: missingCloudinaryConfiguration.length === 0,
    missingCloudinaryConfiguration
  });
});

const startServer = () => {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vehicle-mileage')
    .then(async () => {
      const indexes = await User.collection.indexes();
      const uniqueUsernameIndex = indexes.find(index => index.unique && index.key?.username === 1);

      if (uniqueUsernameIndex) {
        await User.collection.dropIndex(uniqueUsernameIndex.name);
      }

      const batchIndexes = await FuelUsageBatch.collection.indexes();
      const uniqueFileHashIndex = batchIndexes.find(index => index.unique && index.key?.fileHash === 1);
      if (uniqueFileHashIndex) {
        await FuelUsageBatch.collection.dropIndex(uniqueFileHashIndex.name);
      }

      console.log('MongoDB connected');
      // Check if it is the second of the month.
      startMonthlyMileageReminder();
    })
    .catch(err => console.error('MongoDB error:', err));

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, '0.0.0.0', () => console.log(`Server on port ${PORT}`));
};

startServer();

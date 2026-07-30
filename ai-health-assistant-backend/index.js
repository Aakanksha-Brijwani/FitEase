import express from 'express';
 import dotenv from 'dotenv';
 import connectDB from './server.js/server.js/db.js';
 import userRoutes from './routes/userRoutes.js';
 app.use('/api', userRoutes);

 dotenv.config();  // Load environment variables

 const app = express();

 //Middleware
 app.use(express.json()); // For parsing JSON requests

 // Connect to MongoDB
 connectDB();

 // Test route to verify server is running
 app.get('/', (req, res) => {
   res.send('API is running...');
 });

// // Example route for user creation
 app.post('/api/user', (req, res) => {
   const { name, email } = req.body;

   if (!name || !email) {
     return res.status(400).json({ message: 'Name and email are required' });
   }

//   // In a real scenario, you would save to MongoDB
   res.status(201).json({ message: 'User created', user: { name, email } });
 });

 const PORT = process.env.PORT || 5000;

 app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);

});

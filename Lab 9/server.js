const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Built-in middleware: lets us read JSON from req.body
app.use(express.json());

// Application-level middleware: logs every request (method + url)
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};
app.use(logger);

// ---------------- MongoDB connection ----------------
// 1) Put your DATABASE USER here (Atlas -> Security -> Database Access).
//    This is NOT your Atlas website email/password.
// 2) Write them WITHOUT < > brackets. Use letters and numbers only in the password.
const dbUser = 'PUT_USERNAME_HERE';
const dbPassword = 'PUT_PASSWORD_HERE';

// Cluster name is "nbqp71t" -> the character before "t" is the digit ONE (1)
const uri = `mongodb+srv://${dbUser}:${dbPassword}@cluster0.nbqp71t.mongodb.net/courseDB?retryWrites=true&w=majority&appName=Cluster0`;

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log(`Successful Connection to MongoDB`);
  } catch (error) {
    console.log('Failed to connect to MongoDB:', error.message);
  }
};

databaseConnect();

// ---------------- Routes ----------------
app.get('/', (req, res) => {
  res.send('Welcome to the Course Management API');
});

// Import the courses router
const courseRouter = require('./routes/courseRouter');

// Mount the router at /courses
app.use('/courses', courseRouter);

// Any other route -> 404
app.use((req, res) => {
  res.status(404).send('Page not found');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server');
});
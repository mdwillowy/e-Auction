const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv').config();
const colors = require('colors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

connectDB();

const port = process.env.PORT || 5800;

const app = express();

// CORS middleware
app.use(cors());

// Middlewares to accept body data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/items', require('./routes/itemRoutes'));
app.use('/api/bids', require('./routes/bidRoutes'));

app.use(errorHandler); // Use custom error handler

app.listen(port, () => console.log(`Server started on port ${port}`.cyan.underline));
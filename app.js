// app.js
const express = require('express');
const cors = require('cors'); // Import the cors package
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const cashierRoutes = require('./routes/Routes-Cashier');
const kitchenRoutes = require('./routes/Routes-Kitchen');
const authRoutes = require('./routes/Routes-Auth');

const app = express();
const port = 3000;
const MONGODB_URI="mongodb+srv://Vercel-Admin-ToA:NacRS8IRVNJ6DGW5@toa.9likqlg.mongodb.net/?retryWrites=true&w=majority";
// const MONGODB_URI="mongodb://localhost:27017";

// Middleware
app.use(bodyParser.json());
app.use(cors());

// MongoDB connection
mongoose.connect(MONGODB_URI, {})
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.log(err));

app.get('/', (req, res) => {
     res.send('<h1>Hello, Express.js Server!</h1>');
});

// use the routes
app.use('/Cashier', cashierRoutes);
app.use('/Kitchen', kitchenRoutes);
app.use('/Auth', authRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
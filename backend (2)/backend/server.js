// server.js
const express = require('express');
const cors = require('cors'); // Import CORS
const router = require('./routes/router'); // Import authentication routes
require('./config/db'); // Import the database connection

const app = express();

// Enable CORS for all routes
app.use(cors()); // Allow all origins
// or you can configure it to allow specific origin:
// app.use(cors({ origin: 'http://localhost:3000' }));

app.use(express.json());
app.use(router);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

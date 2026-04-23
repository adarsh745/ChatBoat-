const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Main Routes Registry
app.use('/api/chat', chatRoutes);

const PORT = process.env.PORT || 3000;
const HOST = '127.0.0.1'; // Explicitly use IPv4 to avoid Windows loopback issues

app.listen(PORT, HOST, () => {
  console.log(`📡 Backend Active at http://${HOST}:${PORT}`);
});

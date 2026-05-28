require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/db');
const analysisRoutes = require('./src/routes/analysis');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.use('/api', analysisRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

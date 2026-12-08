const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- Check required environment variables ---
const required = ['MONGO_URI', 'JWT_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
    console.error(`Missing environment variables: ${missing.join(', ')}. See backend/.env.example`);
    process.exit(1);
}

// --- Database ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected Successfully!');
    } catch (err) {
        console.error(`MongoDB Connection Error: ${err.message}`);
        process.exit(1);
    }
};
connectDB();

// --- CORS ---
// In production the React app is served by this same server, so CORS is only
// needed for local development (React dev server on :3000) or extra origins
// listed in CLIENT_URL (comma-separated).
const allowedOrigins = ['http://localhost:3000'];
if (process.env.CLIENT_URL) {
    allowedOrigins.push(...process.env.CLIENT_URL.split(',').map((o) => o.trim()));
}
app.use(cors({ origin: allowedOrigins }));

app.use(express.json());

// --- API routes ---
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/registrations', require('./routes/registrationRoutes'));
app.use('/api/volunteers', require('./routes/volunteerRoutes'));
app.use('/api/ngo', require('./routes/ngoRoutes'));

// Unknown API routes return JSON instead of the React page
app.use('/api', (req, res) => res.status(404).json({ msg: 'API route not found' }));

// --- Serve the React build in production ---
if (process.env.NODE_ENV === 'production') {
    const buildPath = path.join(__dirname, '..', 'frontend', 'build');
    app.use(express.static(buildPath));
    // Express 5 needs a named wildcard; send index.html for client-side routes
    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.join(buildPath, 'index.html'));
    });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

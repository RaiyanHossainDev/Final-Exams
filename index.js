// ====================== Import Modules ======================
const express = require('express');
const routes = require('./src/routes/routes');
const db = require('./db');

// ====================== Express App ======================
const app = express();
const PORT = 8000;

// ====================== Middlewares ======================
app.use(express.json());
app.use(routes)
db;
// ====================== Listen Server ======================
app.listen(PORT, (err) => {
    if (err) {
        console.error('Error starting server:', err);
    }else{
        console.log(`Server is running on http://localhost:${PORT}`);
    }
});
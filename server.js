// ============================================
// SERVER.JS - Simple Version
// ============================================

const express = require('express');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
const PORT = 3000;

// Manual CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    if (req.method === 'OPTIONS') {
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
        return res.status(200).json({});
    }
    next();
});

app.use(express.json());
app.use('/api/items', itemRoutes);

// ========== SIMPLE HOME ROUTE ==========
app.get('/', (req, res) => {
    res.send(`
        Server is running on port ${PORT}
        
        Available Endpoints:
        - GET /api/items
        - GET /api/items/:id
        - POST /api/items
        - PUT /api/items/:id
        - DELETE /api/items/:id
    `);
});

// ========== START SERVER ==========
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API: http://localhost:${PORT}/api/items`);
});
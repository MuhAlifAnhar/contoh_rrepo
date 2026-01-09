const express = require('express');
const app = express();

// ini Import middleware
const loggerMiddleware = require('./middlewares/loggerMiddleware');

// ini Import routes
const bookRoutes = require('./routes/bookRoutes');
const adminRoutes = require('./routes/adminRoutes');

// ini GLOBAL MIDDLEWARE
app.use(loggerMiddleware);

// ini ROUTES
app.use('/', bookRoutes);
app.use('/admin', adminRoutes);

// ini 404 MIDDLEWARE
app.use((req, res) => {
    res.status(404).send('404 - Halaman tidak ditemukan');
});

// ini SERVER
app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});

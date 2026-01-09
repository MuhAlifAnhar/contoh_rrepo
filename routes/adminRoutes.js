const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');

// Route admin diproteksi middleware
router.get('/', authMiddleware, adminController.adminPage);

module.exports = router;

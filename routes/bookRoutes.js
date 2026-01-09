const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Halaman umum
router.get('/', bookController.home);

// Daftar buku
router.get('/books', bookController.listBooks);

module.exports = router;

const books = require('../models/bookModel');

const home = (req, res) => {
    res.send('Selamat datang di Perpustakaan Digital');
};

const listBooks = (req, res) => {
    let output = 'Daftar Buku:\n';
    books.forEach((book, index) => {
        output += `${index + 1}. ${book}\n`;
    });
    res.send(output);
};

module.exports = {
    home,
    listBooks
};

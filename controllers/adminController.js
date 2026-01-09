const adminPage = (req, res) => {
    console.log('Admin mengakses halaman admin');
    res.send('Selamat datang Admin Perpustakaan');
};

module.exports = {
    adminPage
};

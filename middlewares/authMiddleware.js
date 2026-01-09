const authMiddleware = (req, res, next) => {
    const { password } = req.query;

    if (password === 'perpus123') {
        next();
    } else {
        res.send('Akses ditolak. Password salah');
    }
};

module.exports = authMiddleware;

var express = require('express');
var router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

router.get('/', function(req, res) {
    res.render('register', { error: null, success: null });
});

router.post('/', async function(req, res) {
    const { email, password, confirmPassword } = req.body;

    if (password.length < 8) {
        return res.render('register', { error: 'Password must be at least 8 characters.', success: null });
    }

    if (password !== confirmPassword) {
        return res.render('register', { error: 'Passwords do not match.', success: null });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ email, password: hashedPassword });
        await user.save();
        res.render('register', { error: null, success: 'Account created!' });
    } catch (err) {
        res.render('register', { error: 'Something went wrong.', success: null });
    }
});

module.exports = router;
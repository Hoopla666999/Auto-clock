const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.register = async (req, res, next) => {
  try {
    // basic stubbed register
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '1d',
    });
    res.json({ token });
  } catch (err) {
    next(err);
  }
};

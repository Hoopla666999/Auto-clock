const Shift = require('../models/shiftModel');

exports.createShift = async (req, res, next) => {
  try {
    const shift = await Shift.create(req.body);
    res.status(201).json(shift);
  } catch (err) {
    next(err);
  }
};

exports.getShifts = async (req, res, next) => {
  try {
    const shifts = await Shift.find();
    res.json(shifts);
  } catch (err) {
    next(err);
  }
};

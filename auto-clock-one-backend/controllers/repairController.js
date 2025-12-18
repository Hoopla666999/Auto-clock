const Repair = require('../models/repairModel');

exports.createRepair = async (req, res, next) => {
  try {
    const repair = await Repair.create(req.body);
    res.status(201).json(repair);
  } catch (err) {
    next(err);
  }
};

exports.getRepairs = async (req, res, next) => {
  try {
    const repairs = await Repair.find();
    res.json(repairs);
  } catch (err) {
    next(err);
  }
};

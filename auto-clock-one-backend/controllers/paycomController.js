exports.getPaycomData = async (req, res, next) => {
  try {
    res.json({ message: 'Paycom endpoint (stub)' });
  } catch (err) {
    next(err);
  }
};

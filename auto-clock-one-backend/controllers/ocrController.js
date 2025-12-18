exports.parseOcr = async (req, res, next) => {
  try {
    // stub - expects uploaded file parser in utils/ocrParser
    res.json({ message: 'OCR parsing endpoint (stub)' });
  } catch (err) {
    next(err);
  }
};

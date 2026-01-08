function validateId(req, res, next) {
  const id = req.params.id;

  // Check if ID exists and is a number
  if (!id || isNaN(id) || parseInt(id) <= 0) {
    return res.status(400).json({
      error: "Valid todo ID is required"
    });
  }

  // If valid, move to next step
  next();
}

module.exports = validateId;

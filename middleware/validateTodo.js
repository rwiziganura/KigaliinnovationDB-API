function validateTodo(req, res, next) {
  const { title } = req.body;

  // Check if title exists
  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "Todo title is required"
    });
  }

  // If valid, move to next step (route)
  next();
}

module.exports = validateTodo;

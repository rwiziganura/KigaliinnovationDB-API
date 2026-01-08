const express = require("express");
const router = express.Router();
const db = require("../DB");
const validateTodo = require("../middleware/validateTodo");
const validateId = require("../middleware/validateId");



// CREATE Todo
router.post("/", validateTodo, (req, res) => {
  const { title } = req.body;
  db.query("INSERT INTO todos (title) VALUES (?)", [title],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ message: "Todo added" });
    }
  );
});

// READ Todos
router.get("/", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

// UPDATE Todo
router.put("/:id", validateId, validateTodo, (req, res) => {
  const { title, completed } = req.body;
  db.query(
    "UPDATE todos SET title=?, completed=? WHERE id=?",
    [title, completed, req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      if (result.affectedRows === 0) return res.status(404).send({ message: "Not found" });
      res.send({ message: "Todo updated" });
    }
  );
});

// DELETE Todo
router.delete("/:id", validateId, (req, res) => {
  db.query("DELETE FROM todos WHERE id=?", [req.params.id],
    err => {
      if (err) return res.status(500).send(err);
      res.send({ message: "Todo deleted" });
    }
  );
});

module.exports = router;

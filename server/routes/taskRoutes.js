const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const validateTask = (req, res, next) => {
  if (req.method === "POST" || req.method === "PUT") {
    const { title, description } = req.body;
    const errors = [];
    if (!title || !title.trim()) errors.push("Title is required");
    if (!description || !description.trim())
      errors.push("Description is required");
    if (errors.length) {
      return res.status(400).json({ message: errors.join(". ") });
    }
  }
  next();
};

router.get("/", getTasks);
router.post("/", validateTask, createTask);
router.put("/:id", validateTask, updateTask);
router.delete("/:id", deleteTask);

module.exports = router;

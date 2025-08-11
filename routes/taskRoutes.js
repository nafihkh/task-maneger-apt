const express = require("express");
const router = express.Router();
const {
  getTask,
  addTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
router.get("/", getTask);
router.post("/", addTask);
router.put("/:id",updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

// Only these fields can be set by the client
function pickFields(body = {}) {
  const data = {};
  for (const key of ["title", "description", "isCompleted", "dueDate"]) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
}

const notFound = (res) => res.status(404).json({ error: "Task not found" });

// Find the task once for every route that uses :id
router.param("id", async (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  req.task = await Task.findById(id);
  if (!req.task) return notFound(res);
  next();
});

// CREATE
router.post("/", async (req, res) => {
  const task = await Task.create(pickFields(req.body));
  res.status(201).json(task);
});

// READ ALL (optional ?completed=true or false)
router.get("/", async (req, res) => {
  const { completed } = req.query;
  const filter = {};
  if (completed !== undefined) {
    if (completed !== "true" && completed !== "false") {
      return res.status(400).json({ error: "completed must be true or false" });
    }
    filter.isCompleted = completed === "true";
  }
  res.json(await Task.find(filter));
});

// READ ONE
router.get("/:id", (req, res) => res.json(req.task));

// UPDATE
router.patch("/:id", async (req, res) => {
  req.task.set(pickFields(req.body));
  await req.task.save(); // runs the schema validation
  res.json(req.task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await req.task.deleteOne();
  res.status(204).send();
});

module.exports = router;

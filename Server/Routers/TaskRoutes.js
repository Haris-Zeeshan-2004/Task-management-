import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
}from "../controller/TaskController.js"

import userAuth from "../Middlewere/userAuth.js";

const router = express.Router();

router.post("/createTask", userAuth, createTask);
router.get("/getTasks", userAuth, getTasks);
router.put("/:id", userAuth, updateTask);
router.delete("/:id", userAuth, deleteTask);

export default router;

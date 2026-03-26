import express from "express";
import isAuth from "../middleware/auth.middleware.js";
import {
  addTodo,
  deleteTodo,
  getAllTodos,
  updateTodo,
} from "../controllers/todo.controller.js";

const router = express.Router();

router.post("/addtodo", isAuth, addTodo);
router.get("/getAllTodos", isAuth, getAllTodos);

router.put("/updateTodo/:id", isAuth, updateTodo);

router.delete("/deleteTodo/:id", isAuth, deleteTodo);

export default router;

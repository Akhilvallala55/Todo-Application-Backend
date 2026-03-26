import Todo from "../models/todo.model.js";

export const addTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    const todo = new Todo({
      title,
      user: req.user.userId,
    });

    await todo.save();
    return res.status(201).json({ message: "todo created successfully", todo });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.userId }).sort({
      createdAt: -1,
    });
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, completed } = req.body;

    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(400).json({ message: "todo not found" });
    }
    if (todo.user.toString() !== req.user.userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;
    await todo.save();
    return res.status(200).json(todo);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (todo.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await todo.deleteOne();

    return res.status(200).json({
      message: "Todo deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

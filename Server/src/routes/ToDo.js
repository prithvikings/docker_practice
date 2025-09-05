import express from "express";
import { validateTodoData} from "../utils/validate.js";
import Todo from "../model/Todo.js";
import { userAuth } from "../middlewares/auth.js";
const todoRouter = express.Router();


todoRouter.post("/save",userAuth,(req,res)=>{
    const { title, description } = req.body;

    validateTodoData(req);
    const newTodo = new Todo({
        title,
        description,
        userId: req.user._id
    });

    newTodo.save()
        .then(() => res.status(201).send("Todo saved successfully"))
        .catch((error) => res.status(500).send("Error saving todo"));
})

todoRouter.get("/get",userAuth,(req,res)=>{
    Todo.find({ userId: req.user._id })
        .then((todos) => res.status(200).json(todos))
        .catch((error) => res.status(500).send("Error fetching todos"));
})

todoRouter.delete("/delete/:id", userAuth, (req, res) => {
  const { id } = req.params;
  Todo.findOneAndDelete({ _id: id, userId: req.user._id })
    .then((todo) => {
      if (!todo) {
        return res.status(404).send("Todo not found or you don't have permission to delete it.");
      }
      res.status(200).send("Todo deleted successfully");
    })
    .catch((error) => res.status(500).send("Error deleting todo"));
});

todoRouter.put("/update/:id",userAuth,(req,res)=>{
    const {id}=req.params;

    Todo.findByIdAndUpdate({ _id: id, userId: req.user._id }, req.body, { new: true })
        .then((updatedTodo) => {
            if (!updatedTodo) {
                return res.status(404).send("Todo not found or you don't have permission to update it.");
            }
            res.status(200).json(updatedTodo);
        })
        .catch((error) => res.status(500).send("Error updating todo"));
})
export default todoRouter;
import React, { useState, useEffect, useContext } from "react";
import { Button } from "./ui/button.jsx";
import toast from 'react-hot-toast';
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export const Content = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isLoggedIn, isLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://todo-fullstack-630q.onrender.com/todo/get", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: 'include',
        });

        if (response.ok) {
          const data = await response.json();
          setTodos(data);
        } else {
          toast.error("Failed to fetch todos.");
        }
      } catch (err) {
        toast.error("An error occurred while fetching todos.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (isLoggedIn) {
      fetchTodos();
    }
  }, [isLoggedIn]);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`https://todo-fullstack-630q.onrender.com/todo/delete/${id}`, {
        method: "DELETE",
        credentials: 'include',
      });
      if (response.ok) {
        setTodos(todos.filter(todo => todo._id !== id));
        toast.success("Todo deleted successfully!");
      } else {
        toast.error("Failed to delete todo.");
      }
    } catch (error) {
      toast.error("An error occurred while deleting the todo.");
      console.error(error);
    }
  };
  
  const handleEdit = (todo) => {
    navigate('/todos', { state: { todo } });
  };

  if (isLoading || loading) {
    return <div className="text-white">Loading todos...</div>;
  }

  if (todos.length === 0) {
    return <div className="text-white">No todos found. Why not create one?</div>;
  }

  return (
    <div className="flex flex-col md:flex-wrap md:flex-row items-start gap-4 bg-zinc-400 shadow-md p-4 rounded-lg text-white w-full">
      {todos.map((item) => (
        <div key={item._id} className="w-full md:w-[calc(33.333%-16px)] p-4 bg-gray-700 rounded-lg shadow-md flex flex-col justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-lg font-bold">{item.title}</h1>
            <p className="text-accent font-medium">{item.description}</p>
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              onClick={() => handleEdit(item)}
              className="flex-1 hover:cursor-pointer hover:bg-gray-200"
              variant="secondary"
            >
              Edit
            </Button>
            <Button
              onClick={() => handleDelete(item._id)}
              className="flex-1 hover:cursor-pointer hover:bg-red-700"
              variant="destructive"
            >
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

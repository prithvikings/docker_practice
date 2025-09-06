import React, { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';

export const TodoSave = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editingTodo = location.state?.todo;

  const [description, setDescription] = useState(editingTodo ? editingTodo.description : '');
  const [title, setTitle] = useState(editingTodo ? editingTodo.title : '');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [description]);

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) {
        toast.error("Title and description are required.");
        return;
    }
    const todoData = { title, description };
    try {
      const url = editingTodo
        ? `https://todo-fullstack-630q.onrender.com/todo/update/${editingTodo._id}`
        : 'https://todo-fullstack-630q.onrender.com/todo/save';
      const method = editingTodo ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
        credentials: 'include',
      });
      if (response.ok) {
        toast.success(`Todo ${editingTodo ? 'updated' : 'saved'} successfully!`);
        setTitle('');
        setDescription('');
        navigate('/');
      } else {
        const errorData = await response.text();
        toast.error(`Failed to save todo: ${errorData}`);
      }
    } catch (error) {
      toast.error('An error occurred while saving the todo: ' + error.message);
      console.error(error);
    }
  };

  return (
    <div className='w-full p-5 rounded-md shadow-md bg-zinc-800 text-white'>
      <h2 className='text-xl font-medium mb-4'>{editingTodo ? 'Edit Your Todo' : 'Save Your Todo'}</h2>
      <form 
        onSubmit={handleSubmit}
        className='flex flex-col gap-4 w-full md:w-1/2 lg:w-1/3'
      >
        <input
          type='text'
          placeholder='Enter your Title...'
          className='p-2 rounded-md bg-zinc-700 text-white outline-none focus:ring-2 focus:ring-sky-600'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          ref={textareaRef}
          value={description}
          onChange={handleDescriptionChange}
          placeholder='Enter your description...'
          className='p-2 rounded-md bg-zinc-700 text-white h-auto resize-none overflow-hidden outline-none focus:ring-2 focus:ring-sky-600'
        />
        <button
          type='submit'
          className='bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md w-1/2 font-medium'
        >
          {editingTodo ? 'Update' : 'Save'}
        </button>
      </form>
    </div>
  );
};

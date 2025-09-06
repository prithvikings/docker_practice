import React, { useState, useRef, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
export const TodoSave = () => {
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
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

  const handlesubmit = async () => {
    const todoData = { title, description };
    try {
      const response = await fetch('http://localhost:3000/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
      });
      if (response.ok) {
        setTitle('');
        setDescription('');
        toast.success('Todo saved successfully!');
      } else {
        toast.error('Failed to save todo.');
      }
    } catch (error) {
      toast.error('An error occurred while saving the todo.'+error.message);
    }
  };

  return (
    <div className='w-full p-5 rounded-md shadow-md bg-zinc-800 text-white'>
      <h2 className='text-xl font-medium mb-4'>Save Your Todo</h2>
      <form 
        onSubmit={(e) => { e.preventDefault(); /* Add your save logic here */ }}
      className='flex flex-col gap-4 w-1/3'>
        <input
          type='text'
          placeholder='Enter your Title...'
          className='p-2 rounded-md bg-zinc-700 text-white'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          ref={textareaRef}
          value={description}
          onChange={handleDescriptionChange}
          placeholder='Enter your description...'
          className='p-2 rounded-md bg-zinc-700 text-white h-auto resize-none overflow-hidden'
        />
        <button
        onClick={handlesubmit}
          type='submit'
          className='bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md w-1/5 font-medium'
        >
          Save
        </button>
      </form>
      <Toaster position="top-right" />
    </div>
  );
};
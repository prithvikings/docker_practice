import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://todo-fullstack-630q.onrender.com/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ firstName, lastName, emailId: email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        toast.success("Registered successfully! Please log in.");
        navigate("/login");
      } else {
        toast.error(data.message || data);
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred during registration.");
    }
  };

  return (
    <div className='w-full min-h-96 bg-zinc-900 rounded-md px-4 py-8'>
      <div className='w-[340px] p-5 rounded-md shadow-md bg-zinc-800 text-white flex flex-col gap-4 items-center '>
        <h2 className='text-xl font-medium'>Register Your Account</h2>
        <form
          onSubmit={handleRegister}
          className='flex flex-col gap-4 w-full p-6 items-center'
        >
          <input
            type='text'
            placeholder='Enter your Firstname...'
            className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type='text'
            placeholder='Enter your Lastname...'
            className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            type='email'
            placeholder='Enter your Email...'
            className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type='password'
            placeholder='Enter your Password...'
            className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className='text-sm text-gray-400'>
            Already have an account?{" "}
            <Link to="/login" className='text-sky-500 hover:underline cursor-pointer'>
              Login
            </Link>
          </p>
          <button
            type='submit'
            className='w-1/2 bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md font-medium'
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

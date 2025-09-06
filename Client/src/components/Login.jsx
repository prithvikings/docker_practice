import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext.jsx';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://todo-fullstack-630q.onrender.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ emailId: email, password }),
        credentials: 'include',
      });
      const data = await response.json();
      if (response.ok) {
        toast.success("Logged in successfully");
        setIsLoggedIn(true);
        navigate("/");
      } else {
        toast.error(data.message || data);
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred during login.");
    }
  };

  return (
    <div className='w-full min-h-96 flex justify-center items-center bg-zinc-900 rounded-md px-6 py-8'>
      <div className='w-[340px] p-5 rounded-md shadow-md bg-zinc-800 text-white flex flex-col gap-4 items-center'>
        <h2 className='text-xl font-medium'>Login to Your Account</h2>
        <form
          onSubmit={handleLogin}
          className='flex flex-col gap-4 w-full p-6 items-center'
        >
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
            Don't have an account?{" "}
            <Link to="/register" className='text-sky-500 hover:underline cursor-pointer'>
              Register
            </Link>
          </p>
          <button
            type='submit'
            className='w-1/2 bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md font-medium'
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

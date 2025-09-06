import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast';
export const Register = () => {
  const [email, setemail] = useState('');
      const [password, setpassword] = useState('');
      const [firstname, setfirstname] = useState('');
      const [lastname, setlastname] = useState('');

      const handleclickRegister=()=>{
        // Add your register logic here
        console.log({
          email,
          password,
          firstname,
          lastname
        });
        toast.success("Registered Successfully")
      }
  return (
    <div className='w-full min-h-96 flex justify-center items-center bg-zinc-900 rounded-md p-4'>
            <div className='w-[340px] p-5 rounded-md shadow-md bg-zinc-800 text-white flex flex-col gap-4 items-center '>
                <h2 className='text-xl font-medium'>Register Your Account</h2>
                <form 
                    onSubmit={(e) => { e.preventDefault(); /* Add your save logic here */ }}
                    className='flex flex-col gap-4 w-full p-6 items-center'
                >

                  <input
                        type='text' 
                        placeholder='Enter your Fisrtname...'
                        className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
                        value={firstname}
                        onChange={(e) => setfirstname(e.target.value)}
                    />
                    <input
                        type='text' 
                        placeholder='Enter your Lastname...'
                        className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
                        value={lastname}
                        onChange={(e) => setlastname(e.target.value)}
                    />
                    <input
                        type='email' // Changed to 'email' for better accessibility and validation
                        placeholder='Enter your Email...'
                        className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                    />
                    <input
                        type='password'
                        placeholder='Enter your Password...'
                        className='p-2 rounded-md bg-zinc-700 text-white w-full outline-none focus:ring-2 focus:ring-sky-600'
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                    />
                    <p className='text-sm text-gray-400'>I have an account? <Link
                     to="/login"
                     className='text-sky-500 hover:underline cursor-pointer'>Login</Link></p>
                    <button
                        type='submit'
                        onClick={handleclickRegister}
                        className='w-1/2 bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md font-medium'
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
  )
}

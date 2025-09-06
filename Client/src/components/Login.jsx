import React, { createContext, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export const loggedincontext = createContext();

export const Login = () => {

    

    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate=useNavigate();
    const handlelogin= async()=>{
        try{
            const response = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            const data = await response.json();
            if(response.ok){
                alert("Logged in successfully");
                setIsLoggedIn(true);
                navigate("/");
            }else{
                alert(data.message);
            }
        }catch(err){
            console.log(err)
        }
    }
    return (
        <loggedincontext.Provider value={{isLoggedIn,setIsLoggedIn}} >
            <div className='w-full min-h-96 flex justify-center items-center bg-zinc-900 rounded-md'>
            <div className='w-[340px] p-5 rounded-md shadow-md bg-zinc-800 text-white flex flex-col gap-4 items-center'>
                <h2 className='text-xl font-medium'>Login to Your Account</h2>
                <form 
                    onSubmit={(e) => { e.preventDefault(); /* Add your save logic here */ }}
                    className='flex flex-col gap-4 w-full p-6 items-center'
                >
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
                    <p className='text-sm text-gray-400'>Don't have an account? <Link
                     to="/register"
                     className='text-sky-500 hover:underline cursor-pointer'>Register</Link></p>
                    <button
                        type='submit'
                        onClick={handlelogin}
                        className='w-1/2 bg-sky-600 hover:cursor-pointer hover:bg-sky-700 text-white p-2 rounded-md font-medium'
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
        </loggedincontext.Provider>
    );
};
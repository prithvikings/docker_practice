import React from "react";
import { Button } from "./ui/button";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loggedincontext } from "./Login";
export const Navbar = () => {


  const {islogin,setIslogin}=useContext(loggedincontext);

  const navigate=useNavigate();
const handlehome=()=>{
  navigate("/");
}


const createTask=()=>{
  navigate("/todos");
}

const handlelogin=()=>{
  navigate("/login");
}


  return (
    <div className=" w-full p-5 rounded-md shadow-md bg-zinc-800 text-white flex items-center justify-between">
      <h1 className=" text-2xl font-medium font-gilroy text-gray-100">
        Notify
      </h1>

      <div className=" flex items-center gap-4">
        {islogin ? (
          <>
            <Button
            onClick={handlehome}
              variant="secondary"
              className=" bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Home
            </Button>

            <Button
            onClick={createTask}
              variant="secondary"
              className=" bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Create Task
            </Button>

            <Button
              onClick={() => setIslogin(false)}
              variant="Secondary"
              className=" bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Logout
            </Button>
          </>
        ) : (
          <Button
            onClick={handlelogin}
            variant="secondary"
            className=" bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
          >
            Login
          </Button>
        )}
      </div>
    </div>
  );
};

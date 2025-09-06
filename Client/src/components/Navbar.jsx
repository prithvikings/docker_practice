import React, { useContext } from "react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export const Navbar = () => {
  const { isLoggedIn, handleLogout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleHome = () => navigate("/");
  const createTask = () => navigate("/todos");
  const handleLogin = () => navigate("/login");
  const handleRegister = () => navigate("/register");

  return (
    <div className="w-full p-5 rounded-md shadow-md bg-zinc-800 text-white flex items-center justify-between">
      <h1 className="text-2xl font-medium font-gilroy text-gray-100">Notify</h1>
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <Button
              onClick={handleHome}
              variant="secondary"
              className="bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Home
            </Button>
            <Button
              onClick={createTask}
              variant="secondary"
              className="bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Create Task
            </Button>
            <Button
              onClick={handleLogout}
              variant="secondary"
              className="bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button
              onClick={handleRegister}
              variant="secondary"
              className="bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Register
            </Button>
            <Button
              onClick={handleLogin}
              variant="secondary"
              className="bg-zinc-700 text-white hover:bg-zinc-600 hover:scale-105 transition-transform duration-200 ease-in-out hover:cursor-pointer"
            >
              Login
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

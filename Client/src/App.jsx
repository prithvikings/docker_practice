import React from 'react';
import { Content } from "./components/Content.jsx";
import { TodoSave } from "./components/TodoSave.jsx";
import { Login } from "./components/Login.jsx";
import { Register } from "./components/Register.jsx";
import { Toaster } from "react-hot-toast";
import { Navbar } from './components/Navbar.jsx';
import { AuthContext, AuthProvider } from './context/AuthContext.jsx';

import { createBrowserRouter, Outlet, RouterProvider, Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const { isLoggedIn, isLoading } = React.useContext(AuthContext);

    if (isLoading) {
        return <div className="min-h-[50vh] flex items-center justify-center text-white">Loading...</div>;
    }

    return isLoggedIn ? children : <Navigate to="/login" />;
};

const RootLayout = () => {
  const { isLoggedIn } = React.useContext(AuthContext);

  return (
    <div className="min-h-screen w-full bg-zinc-700 p-4 flex flex-col gap-4">
      <Navbar />
      <div className="flex-grow flex items-center justify-center">
        {/* Only render Outlet if the user is logged in or on a public route */}
        {isLoggedIn || window.location.pathname === '/login' || window.location.pathname === '/register' ? <Outlet /> : <div className="text-white text-xl">Please log in to view this content.</div>}
      </div>
      <Toaster position="top-right" />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthProvider><RootLayout /></AuthProvider>,
    children: [
      {
        path: "/",
        element: <PrivateRoute><Content /></PrivateRoute>
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/todos",
        element: <PrivateRoute><TodoSave /></PrivateRoute>
      },
      {
        path: "/register",
        element: <Register />
      }
    ]
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

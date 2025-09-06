import { Navbar } from "./components/Navbar";
import { Content } from "./components/Content";
import { TodoSave } from "./components/TodoSave";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { Toaster } from "react-hot-toast";

import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

// Define the main layout component that includes Navbar and Outlet
const RootLayout = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-700 p-4 flex flex-col gap-4">
      <Navbar />
      <Outlet />
      <Toaster position="top-right" />
    </div>
  );
};

// Define the router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true, // This is the default child route for the parent
        element: <Content />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/todos",
        element: <TodoSave />
      },
      {
        path: "/register",
        element: <Register />
      }
    ]
  },
]);

// The main App component only needs to render the RouterProvider
function App() {
  return <RouterProvider router={router} />;
}

export default App;
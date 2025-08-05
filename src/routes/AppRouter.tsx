import { Navigate, createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import type { JSX } from "react/jsx-runtime";
import { useAuth } from "../context/aut";
import { Login } from "../pages/Login";


  const PrivateRoute = ({ children }: { children: JSX.Element }) => {
    const { isAuthenticated } = useAuth();
  
    return isAuthenticated ? children : <Navigate to="/" />;
  };
export const RootRoutes = createBrowserRouter(
    [
      {
        path: '/',
        element: <Login />,
      },
      {
        path: '/home',
        element: 
        <PrivateRoute>
            <Home />
        </PrivateRoute>
      },
    ],
    
  );


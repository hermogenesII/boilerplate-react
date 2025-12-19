import { createBrowserRouter } from "react-router-dom"
import Landing from "@/pages/Landing"
import Dashboard from "@/pages/Dashboard"
import Login from "@/pages/Login"
import Signup from "@/pages/Signup"
import ForgotPassword from "@/pages/ForgotPassword"
import ResetPassword from "@/pages/ResetPassword"
import { ProtectedRoute } from "@/components/ProtectedRoute"

/**
 * React Router Configuration
 * Defines all routes for the application
 * 
 * Routes:
 * - / (public) - Landing page (marketing)
 * - /login (public) - Login page
 * - /signup (public) - Signup page
 * - /forgot-password (public) - Forgot password page
 * - /reset-password (public) - Reset password page (from email link)
 * - /dashboard (protected) - User dashboard (requires authentication)
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
])


import { createBrowserRouter } from "react-router-dom"
import Landing from "@/pages/Landing"
import Dashboard from "@/pages/Dashboard"

/**
 * React Router Configuration
 * Defines all routes for the application
 * 
 * Routes:
 * - / (public) - Landing page (marketing)
 * - /dashboard (protected) - User dashboard (requires authentication)
 * 
 * TODO: Add authentication protection to /dashboard route
 * TODO: Add Login and Signup routes when auth components are ready
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    // TODO: Add protected route wrapper when auth is implemented
    // element: (
    //   <ProtectedRoute>
    //     <Dashboard />
    //   </ProtectedRoute>
    // ),
  },
  // TODO: Add these routes when auth components are ready
  // {
  //   path: "/login",
  //   element: <Login />,
  // },
  // {
  //   path: "/signup",
  //   element: <Signup />,
  // },
])


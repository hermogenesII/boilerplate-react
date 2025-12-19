import { RouterProvider } from "react-router-dom"
import { router } from "./routes"

/**
 * Main App component
 * Uses React Router for client-side routing
 * Mobile-first: All components are responsive by default
 */
function App() {
  return <RouterProvider router={router} />
}

export default App

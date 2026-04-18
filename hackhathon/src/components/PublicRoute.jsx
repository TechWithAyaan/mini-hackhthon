import { Navigate } from "react-router-dom"
import { useAuth } from "../AuthContext"

// Agar already logged in hai to login page nahi khulegaa — dashboard pe redirect
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return null  // Auth load hone tak wait karo
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

export default PublicRoute

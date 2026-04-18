import { Navigate } from "react-router-dom"
import { useAuth } from "../AuthContext"

// Bina login ke protected pages nahi khulengi
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return null  // Auth load hone tak wait karo
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default ProtectedRoute

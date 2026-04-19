 import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./AuthContext"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"
import PublicRoute from "./components/PublicRoute"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Explore from "./pages/Explore"
import Leaderboard from "./pages/Leaderboard"
import Dashboard from "./pages/Dashboard"
import CreateRequest from "./pages/CreateRequest"
import Messages from "./pages/Messages"
import RequestDetail from "./pages/RequestDetail"
import Profile from "./pages/Profile"
import AiCenter from "./pages/AiCenter"
import Notifications from "./pages/Notifications"

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: "100vh" }}>
          <Navbar />
          <Routes>
            {/* Public pages — anyone can see */}
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/request/:id" element={<RequestDetail />} />
            <Route path="/ai-center" element={<AiCenter />} />
            <Route path="/notifications" element={<Notifications />} />

            {/* Login — agar logged in hai to dashboard pe redirect */}
            <Route path="/login" element={
              <PublicRoute><Login /></PublicRoute>
            } />

            {/* Protected pages — sirf logged in users */}
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/create-request" element={
              <ProtectedRoute><CreateRequest /></ProtectedRoute>
            } />
            <Route path="/messages" element={
              <ProtectedRoute><Messages /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

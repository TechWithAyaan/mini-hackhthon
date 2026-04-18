import { NavLink, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../AuthContext"
import "./Navbar.css"

const Navbar = () => {
  const { pathname } = useLocation()
  const { user, userData, logout } = useAuth()
  const navigate = useNavigate()
  const isHome = pathname === "/"

  const handleLogout = async () => {
    await logout()
    navigate("/login")
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <span className="navbar-logo-icon">H</span>
        <span className="navbar-logo-text">HelpHub AI</span>
      </div>

      {user ? (
        /* ── Logged in navbar ── */
        <ul className="navbar-links">
          <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Dashboard</NavLink></li>
          <li><NavLink to="/explore" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Explore</NavLink></li>
          {(userData?.role === "Need Help" || userData?.role === "Both") && (
            <li><NavLink to="/create-request" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Create Request</NavLink></li>
          )}
          {(userData?.role === "Can Help" || userData?.role === "Both") && (
            <li><NavLink to="/messages" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Messages</NavLink></li>
          )}
          <li><NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Leaderboard</NavLink></li>
        </ul>
      ) : isHome ? (
        /* ── Home page navbar ── */
        <ul className="navbar-links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Home</NavLink></li>
          <li><NavLink to="/explore" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Explore</NavLink></li>
          <li><NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Leaderboard</NavLink></li>
          <li><NavLink to="/ai-center" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>AI Center</NavLink></li>
        </ul>
      ) : (
        <ul className="navbar-links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Home</NavLink></li>
          <li><NavLink to="/explore" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Explore</NavLink></li>
          <li><NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>Leaderboard</NavLink></li>
          <li><NavLink to="/ai-center" className={({ isActive }) => isActive ? "nav-active-pill" : ""}>AI Center</NavLink></li>
        </ul>
      )}

      <div className="navbar-right">
        {user ? (
          <>
            <span className="navbar-username">
              {userData?.name || user.displayName || user.email}
            </span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : isHome ? (
          <>
            <span className="live-signal">
              Live community signals
            </span>
            <button className="join-btn" onClick={() => navigate("/login")}>Join the platform</button>
          </>
        ) : (
          <button className="join-btn" onClick={() => navigate("/login")}>Login</button>
        )}
      </div>
    </nav>
  )
}

export default Navbar

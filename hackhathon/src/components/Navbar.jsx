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

  const getNavConfig = () => {
    switch (pathname) {
      case "/":
        return {
          links: [
            { to: "/", label: "Home", end: true },
            { to: "/explore", label: "Explore" },
            { to: "/leaderboard", label: "Leaderboard" },
            { to: "/ai-center", label: "AI Center" },
          ],
          right: (
            <div className="navbar-right">
              <span className="live-signal">Live community signals</span>
              <button className="join-btn" onClick={() => navigate("/login")}>Join the platform</button>
            </div>
          )
        }
      case "/explore":
        if (user) {
          const expLinks = [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
          ]
          if (userData?.role === "Need Help" || userData?.role === "Both") {
            expLinks.push({ to: "/create-request", label: "Create Request" })
          }
          if (userData?.role === "Can Help" || userData?.role === "Both") {
            expLinks.push({ to: "/messages", label: "Messages" })
          }
          expLinks.push({ to: "/notifications", label: "Notifications" })
          
          return {
            links: expLinks,
            right: (
              <div className="navbar-right">
                <span className="navbar-username">
                  {userData?.name || user.displayName || user.email}
                </span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            )
          }
        } else {
          return {
            links: [
              { to: "/", label: "Home", end: true },
              { to: "/explore", label: "Explore" },
              { to: "/leaderboard", label: "Leaderboard" },
              { to: "/notifications", label: "Notifications" },
            ],
            right: (
              <div className="navbar-right">
                <button className="join-btn" onClick={() => navigate("/login")}>Login</button>
              </div>
            )
          }
        }
      case "/ai-center":
        return {
          links: [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/create-request", label: "Create Request" },
            { to: "/ai-center", label: "AI Center" },
          ],
          right: null
        }
      case "/messages":
        return {
          links: [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
            { to: "/messages", label: "Messages" },
          ],
          right: null
        }
      case "/login":
        return {
          links: [
            { to: "/", label: "Home", end: true },
            { to: "/explore", label: "Explore" },
            { to: "/leaderboard", label: "Leaderboard" },
          ],
          right: null
        }
      case "/notifications":
        return {
          links: [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
            { to: "/notifications", label: "Notifications" },
          ],
          right: null
        }
      case "/leaderboard":
        return {
          links: [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
            { to: "/leaderboard", label: "Leaderboard" },
          ],
          right: null
        }
      case "/profile":
        return {
          links: [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
            { to: "/profile", label: "Profile" },
          ],
          right: null
        }
      // Default fallback using user status
      default:
        if (user) {
          const defaultLinks = [
            { to: "/dashboard", label: "Dashboard" },
            { to: "/explore", label: "Explore" },
          ]
          if (userData?.role === "Need Help" || userData?.role === "Both") {
            defaultLinks.push({ to: "/create-request", label: "Create Request" })
          }
          if (userData?.role === "Can Help" || userData?.role === "Both") {
            defaultLinks.push({ to: "/messages", label: "Messages" })
          }
          defaultLinks.push({ to: "/leaderboard", label: "Leaderboard" })
          
          return {
            links: defaultLinks,
            right: (
              <div className="navbar-right">
                <span className="navbar-username">
                  {userData?.name || user.displayName || user.email}
                </span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            )
          }
        } else {
          return {
            links: [
              { to: "/", label: "Home", end: true },
              { to: "/explore", label: "Explore" },
              { to: "/leaderboard", label: "Leaderboard" },
              { to: "/ai-center", label: "AI Center" },
            ],
            right: (
              <div className="navbar-right">
                <button className="join-btn" onClick={() => navigate("/login")}>Login</button>
              </div>
            )
          }
        }
    }
  }

  const navConfig = getNavConfig()

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <span className="navbar-logo-icon">H</span>
        <span className="navbar-logo-text">HelpHub AI</span>
      </div>

      <ul className="navbar-links">
        {navConfig.links.map((link, idx) => (
          <li key={idx}>
            <NavLink 
              to={link.to} 
              end={link.end} 
              className={({ isActive }) => isActive ? "nav-active-pill" : ""}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {navConfig.right}
    </nav>
  )
}

export default Navbar

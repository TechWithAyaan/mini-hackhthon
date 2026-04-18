import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../AuthContext"
import "./Login.css"

const Login = () => {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("Both")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      if (isSignup) {
        await signup(name, email, password, role)
      } else {
        await login(email, password)
      }
      navigate("/dashboard")
    } catch (err) {
      const msg = err.message || "Something went wrong"
      setError(msg.replace("Firebase: ", "").replace(/\(auth\/.*\)\.?/, "").trim())
    }
    setLoading(false)
  }

  return (
    <div className="login-page">
      <div className="login-container">

        {/* LEFT */}
        <div className="login-left">
          <p className="login-left-eyebrow">COMMUNITY ACCESS</p>
          <h1 className="login-left-heading">Enter the support<br />network.</h1>
          <p className="login-left-desc">
            Choose your role, and jump into a multi-page product flow designed for asking, offering, and tracking help with a premium interface.
          </p>
          <ul className="login-left-list">
            <li>Role-based entry for Need Help, Can Help, or Both</li>
            <li>Direct path into dashboard, requests, AI Center, and community feed</li>
            <li>Persistent session powered by Firebase Auth</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <p className="login-right-eyebrow">LOGIN / SIGNUP</p>
          <h2 className="login-right-heading">
            {isSignup ? "Create your community profile" : "Authenticate your community profile"}
          </h2>

          <form className="login-form" onSubmit={handleSubmit}>

            {isSignup && (
              <div className="login-field">
                <label className="login-label">Full Name</label>
                <input
                  className="login-input"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
            )}

            {isSignup && (
              <div className="login-field">
                <label className="login-label">Role selection</label>
                <select className="login-select" value={role} onChange={e => setRole(e.target.value)}>
                  <option value="Both">Both</option>
                  <option value="Need Help">Need Help</option>
                  <option value="Can Help">Can Help</option>
                </select>
              </div>
            )}

            <div className="login-row">
              <div className="login-field">
                <label className="login-label">Email</label>
                <input
                  className="login-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="login-field">
                <label className="login-label">Password</label>
                <input
                  className="login-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? "Please wait..." : isSignup ? "Create account" : "Continue to dashboard"}
            </button>

            <p className="login-toggle">
              {isSignup ? "Already have an account?" : "Don't have an account?"}
              <button
                type="button"
                className="login-toggle-btn"
                onClick={() => { setIsSignup(!isSignup); setError("") }}
              >
                {isSignup ? " Log in" : " Sign up"}
              </button>
            </p>

          </form>
        </div>

      </div>
    </div>
  )
}

export default Login

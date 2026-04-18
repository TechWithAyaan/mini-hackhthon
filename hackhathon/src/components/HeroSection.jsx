import { useNavigate } from "react-router-dom"
import "./HeroSection.css"

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section className="hero">

      {/* LEFT */}
      <div className="hero-left">
        <p className="hero-eyebrow">SMIT GRAND CODING NIGHT 2026</p>
        <h1 className="hero-heading">
          Find help faster.<br />
          Become help that<br />
          matters.
        </h1>
        <p className="hero-desc">
          HelpHub AI is a community-powered support network for students, mentors,
          creators, and builders. Ask for help, offer help, track impact, and let AI surface
          smarter matches across the platform.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate("/explore")}>Open product demo</button>
          <button className="btn-secondary" onClick={() => navigate("/create-request")}>Post a request</button>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <p className="stat-label">MEMBERS</p>
            <p className="stat-number">384+</p>
            <p className="stat-desc">Students, mentors, and helpers in the loop.</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">REQUESTS</p>
            <p className="stat-number">72+</p>
            <p className="stat-desc">Support posts shared across learning journeys.</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">SOLVED</p>
            <p className="stat-number">69+</p>
            <p className="stat-desc">Problems resolved through fast community action.</p>
          </div>
        </div>
      </div>

      {/* RIGHT dark card */}
      <div className="hero-right">
        <div className="hero-right-orb"></div>
        <p className="hero-right-eyebrow">LIVE PRODUCT FEEL</p>
        <h2 className="hero-right-heading">
          More than a form.<br />More like an<br />ecosystem.
        </h2>
        <p className="hero-right-desc">
          A polished multi-page experience inspired by product platforms, with AI summaries,
          trust scores, contribution signals, notifications, and leaderboard momentum built
          directly in HTML, CSS, JavaScript, and LocalStorage.
        </p>
        <div className="hero-features">
          <div className="feature-card">
            <h4>AI request intelligence</h4>
            <p>Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</p>
          </div>
          <div className="feature-card">
            <h4>Community trust graph</h4>
            <p>Badges, helper rankings, trust score boosts, and visible contribution history.</p>
          </div>
          <div className="feature-card">
            <h4 className="feature-percent">100%</h4>
            <p>Top trust score currently active across the sample mentor network.</p>
          </div>
        </div>
      </div>

    </section>
  )
}

export default HeroSection

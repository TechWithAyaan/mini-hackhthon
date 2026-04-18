import "./Dashboard.css"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"

const recentRequests = [
  {
    tags: [
      { label: "Web Development", cls: "tag-webdev" },
      { label: "High", cls: "tag-high" },
      { label: "Open", cls: "tag-open" },
    ],
    title: "Need help making my portfolio responsive before demo day",
    desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
    extraTags: [
      { label: "HTML/CSS", cls: "tag-htmlcss" },
      { label: "Responsive", cls: "tag-responsive" },
      { label: "Portfolio", cls: "tag-portfolio" },
    ],
    author: "Sara Noor",
    location: "Karachi",
    helpers: 1,
  },
  {
    tags: [
      { label: "Design", cls: "tag-design" },
      { label: "Medium", cls: "tag-medium" },
      { label: "Open", cls: "tag-open" },
    ],
    title: "Looking for Figma feedback on a volunteer event poster",
    desc: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.",
    extraTags: [
      { label: "Figma", cls: "tag-figma" },
      { label: "Poster", cls: "tag-poster" },
      { label: "Design Review", cls: "tag-designreview" },
    ],
    author: "Ayaan Faheem",
    location: "Lahore",
    helpers: 1,
  },
  {
    tags: [
      { label: "Career", cls: "tag-career" },
      { label: "Low", cls: "tag-low" },
      { label: "Solved", cls: "tag-solved" },
    ],
    title: "Need mock interview support for internship applications",
    desc: "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.",
    extraTags: [
      { label: "Interview Prep", cls: "tag-interviewprep" },
      { label: "Career", cls: "tag-career" },
      { label: "Frontend", cls: "tag-frontend" },
    ],
    author: "Sara Noor",
    location: "Remote",
    helpers: 2,
  },
]

const notifications = [
  {
    title: "New helper matched to your responsive portfolio request",
    meta: "Match • 12 min ago",
    status: "Unread",
    statusCls: "notif-unread",
  },
  {
    title: "Your trust score increased after a solved request",
    meta: "Reputation • 1 hr ago",
    status: "Unread",
    statusCls: "notif-unread",
  },
  {
    title: "AI Center detected rising demand for interview prep",
    meta: "Insight • Today",
    status: "Read",
    statusCls: "notif-read",
  },
]

const aiInsights = [
  { label: "Most requested category", value: "Web Development" },
  { label: "Your strongest trust driver", value: "Design Ally" },
  { label: "AI says you can mentor in", value: "HTML/CSS, UI/UX, Career Guidance, Figma" },
  { label: "Your active requests", value: "1" },
]

const stats = [
  { eyebrow: "TRUST SCORE", value: "92%", desc: "Driven by solved requests and consistent support." },
  { eyebrow: "HELPING", value: "2", desc: "Requests where you are currently listed as a helper." },
  { eyebrow: "OPEN REQUESTS", value: "2", desc: "Community requests currently active across the feed." },
  { eyebrow: "AI PULSE", value: "1 trends", desc: "Trend count detected in the latest request activity." },
]

const Dashboard = () => {
  const { userData, user } = useAuth()
  const navigate = useNavigate()
  const displayName = userData?.name || user?.displayName || "User"
  return (
    <div className="dashboard-page">

      {/* Banner */}
      <div className="dashboard-banner">
        <p className="dashboard-eyebrow">DASHBOARD</p>
        <h1 className="dashboard-heading">Welcome back, {displayName}.</h1>
        <p className="dashboard-desc">
          Your command center for requests, AI insights, helper momentum, and live community activity.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="dashboard-stats">
        {stats.map((s, i) => (
          <div className="dash-stat-card" key={i}>
            <p className="dash-stat-eyebrow">{s.eyebrow}</p>
            <p className="dash-stat-value">{s.value}</p>
            <p className="dash-stat-desc">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="dashboard-bottom">

        {/* LEFT — Recent Requests */}
        <div className="dash-section">
          <p className="dash-section-eyebrow">RECENT REQUESTS</p>
          <div className="dash-section-header">
            <h2 className="dash-section-heading">What the community<br />needs right now</h2>
            <button className="dash-feed-btn" onClick={() => navigate("/explore")}>Go to<br />feed</button>
          </div>
          <div className="dash-feed">
            {recentRequests.map((req, i) => (
              <div className="dash-req-card" key={i}>
                <div className="dash-req-tags">
                  {req.tags.map((t, j) => (
                    <span key={j} className={`dash-tag ${t.cls}`}>{t.label}</span>
                  ))}
                </div>
                <h3 className="dash-req-title">{req.title}</h3>
                <p className="dash-req-desc">{req.desc}</p>
                <div className="dash-req-tags">
                  {req.extraTags.map((t, j) => (
                    <span key={j} className={`dash-tag ${t.cls}`}>{t.label}</span>
                  ))}
                </div>
                <div className="dash-req-footer">
                  <div>
                    <p className="dash-req-author">{req.author}</p>
                    <p className="dash-req-meta">{req.location} • {req.helpers} helper interested</p>
                  </div>
                  <button 
                    className="dash-open-btn" 
                    onClick={() => navigate(`/request/dash-${i}`, { state: { request: req } })}
                  >
                    Open details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — AI Insights + Notifications */}
        <div className="dash-right-col">
          <div className="dash-ai-card">
            <p className="dash-section-eyebrow">AI INSIGHTS</p>
            <h2 className="dash-ai-heading">Suggested actions for you</h2>
            <div className="dash-ai-list">
              {aiInsights.map((item, i) => (
                <div className="dash-ai-row" key={i}>
                  <span className="dash-ai-label">{item.label}</span>
                  <span className="dash-ai-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash-notif-card">
            <p className="dash-section-eyebrow">NOTIFICATIONS</p>
            <h2 className="dash-ai-heading">Latest updates</h2>
            <div className="dash-notif-list">
              {notifications.map((n, i) => (
                <div className="dash-notif-row" key={i}>
                  <div className="dash-notif-info">
                    <p className="dash-notif-title">{n.title}</p>
                    <p className="dash-notif-meta">{n.meta}</p>
                  </div>
                  <span className={`dash-notif-badge ${n.statusCls}`}>{n.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard

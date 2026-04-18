import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"
import "./Explore.css"

// Fallback static data — Firebase empty ho to bhi kaam kare
const staticRequests = [
  {
    id: "req-1",
    tags: [{ label: "Web Development", cls: "tag-webdev" }, { label: "High", cls: "tag-high" }, { label: "Solved", cls: "tag-solved" }],
    title: "Need help making my portfolio responsive before demo day",
    desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
    extraTags: [{ label: "HTML/CSS", cls: "tag-htmlcss" }, { label: "Responsive", cls: "tag-responsive" }, { label: "Portfolio", cls: "tag-portfolio" }],
    requester: { name: "Sara Noor", location: "Karachi", trust: 74 },
    helpers: [{ name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", trust: 92 }],
    location: "Karachi",
    category: "Web Development",
    urgency: "High",
    aiSummary: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.",
  },
  {
    id: "req-2",
    tags: [{ label: "Design", cls: "tag-design" }, { label: "Medium", cls: "tag-medium" }, { label: "Open", cls: "tag-open" }],
    title: "Looking for Figma feedback on a volunteer event poster",
    desc: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.",
    extraTags: [{ label: "Figma", cls: "tag-figma" }, { label: "Poster", cls: "tag-poster" }, { label: "Design Review", cls: "tag-designreview" }],
    requester: { name: "Ayaan Faheem", location: "Lahore", trust: 88 },
    helpers: [],
    location: "Lahore",
    category: "Design",
    urgency: "Medium",
    aiSummary: "Design feedback request for a community poster. Needs help with visual hierarchy and typography.",
  },
  {
    id: "req-3",
    tags: [{ label: "Career", cls: "tag-career" }, { label: "Low", cls: "tag-low" }, { label: "Solved", cls: "tag-solved" }],
    title: "Need mock interview support for internship applications",
    desc: "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.",
    extraTags: [{ label: "Interview Prep", cls: "tag-interviewprep" }, { label: "Career", cls: "tag-career" }, { label: "Frontend", cls: "tag-frontend" }],
    requester: { name: "Sara Noor", location: "Remote", trust: 74 },
    helpers: [
      { name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", trust: 92 },
      { name: "Hassan Ali", skills: "JavaScript, React, Git/GitHub", trust: 88 },
    ],
    location: "Remote",
    category: "Career",
    urgency: "Low",
    aiSummary: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.",
  },
]

const Explore = () => {
  const navigate = useNavigate()
  const [allRequests, setAllRequests] = useState(staticRequests)
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState("")
  const [urgency, setUrgency] = useState("")
  const [skills, setSkills] = useState("")
  const [location, setLocation] = useState("")

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const snapshot = await getDocs(collection(db, "requests"))
        if (!snapshot.empty) {
          const fbData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          // Mix Firebase data with static fallbacks so Career & Design are always visible in the demo
          setAllRequests([...fbData, ...staticRequests])
        } else {
          setAllRequests(staticRequests)
        }
      } catch (err) {
        console.error("Firebase fetch error:", err)
        // static data already set hai
      } finally {
        setLoading(false)
      }
    }
    fetchRequests()
  }, [])

  const filtered = allRequests.filter((r) => {
    if (category && r.category !== category) return false
    if (urgency && r.urgency !== urgency) return false
    if (skills &&
      !r.title?.toLowerCase().includes(skills.toLowerCase()) &&
      !r.desc?.toLowerCase().includes(skills.toLowerCase())) return false
    if (location && !r.location?.toLowerCase().includes(location.toLowerCase())) return false
    return true
  })

  return (
    <div className="explore-page">
      {/* Hero Banner */}
      <div className="explore-banner">
        <p className="explore-banner-eyebrow">EXPLORE / FEED</p>
        <h1 className="explore-banner-heading">
          Browse help requests with filterable<br />community context.
        </h1>
        <p className="explore-banner-desc">
          Filter by category, urgency, skills, and location to surface the best matches.
        </p>
      </div>

      {/* Body */}
      <div className="explore-body">
        {/* Sidebar Filters */}
        <aside className="explore-sidebar">
          <p className="sidebar-eyebrow">FILTERS</p>
          <h2 className="sidebar-heading">Refine the feed</h2>

          <div className="filter-group">
            <label className="filter-label">Category</label>
            <select className="filter-select" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">All categories</option>
              <option value="Web Development">Web Development</option>
              <option value="Design">Design</option>
              <option value="Career">Career</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Urgency</label>
            <select className="filter-select" value={urgency} onChange={e => setUrgency(e.target.value)}>
              <option value="">All urgency levels</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Skills</label>
            <input
              className="filter-input"
              placeholder="React, Figma, Git/GitHub"
              value={skills}
              onChange={e => setSkills(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Location</label>
            <input
              className="filter-input"
              placeholder="Karachi, Lahore, Remote"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>
        </aside>

        {/* Feed */}
        <div className="explore-feed">
          {loading ? (
            <p className="no-results">Loading requests...</p>
          ) : filtered.length === 0 ? (
            <p className="no-results">No requests match your filters.</p>
          ) : (
            filtered.map((req) => (
              <div className="feed-card" key={req.id}>
                <div className="req-tags">
                  {(req.tags || []).map((t, j) => (
                    <span key={j} className={`req-tag ${t.cls}`}>{t.label}</span>
                  ))}
                </div>
                <h3 className="feed-card-title">{req.title}</h3>
                <p className="feed-card-desc">{req.desc}</p>
                {(req.extraTags || []).length > 0 && (
                  <div className="req-tags">
                    {req.extraTags.map((t, j) => (
                      <span key={j} className={`req-tag ${t.cls}`}>{t.label}</span>
                    ))}
                  </div>
                )}
                <div className="feed-card-footer">
                  <div>
                    <p className="feed-card-author">{req.requester?.name || req.author}</p>
                    <p className="feed-card-meta">{req.location} • {req.helpers?.length || 0} helper interested</p>
                  </div>
                  <button
                    className="feed-open-btn"
                    onClick={() => navigate(`/request/${req.id}`, { state: { request: req } })}
                  >
                    Open details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Explore

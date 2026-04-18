import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"
import "./FeaturedRequests.css"

// Fallback static data — Firebase empty ho to bhi kaam kare
const staticRequests = [
  {
    id: "req-1",
    tags: [
      { label: "Web Development", cls: "tag-webdev" },
      { label: "High", cls: "tag-high" },
      { label: "Solved", cls: "tag-solved" },
    ],
    title: "Need help making my portfolio responsive before demo day",
    desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
    extraTags: [
      { label: "HTML/CSS", cls: "tag-htmlcss" },
      { label: "Responsive", cls: "tag-responsive" },
      { label: "Portfolio", cls: "tag-portfolio" },
    ],
    requester: { name: "Sara Noor", location: "Karachi", trust: 74 },
    helpers: [{ name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", trust: 92 }],
    location: "Karachi",
    category: "Web Development",
    urgency: "High",
    aiSummary: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.",
  },
  {
    id: "req-2",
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
    requester: { name: "Ayaan Faheem", location: "Lahore", trust: 88 },
    helpers: [],
    location: "Lahore",
    category: "Design",
    urgency: "Medium",
    aiSummary: "Design feedback request for a community poster. Needs help with visual hierarchy and typography.",
  },
  {
    id: "req-3",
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

const FeaturedRequests = () => {
  const navigate = useNavigate()
  const [requests, setRequests] = useState(staticRequests)

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const snapshot = await getDocs(collection(db, "requests"))
        if (!snapshot.empty) {
          const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          // Sirf pehle 3 show karo Home page par
          setRequests(data.slice(0, 3))
        }
      } catch (err) {
        console.error("Firebase fetch error:", err)
        // static data already set hai
      }
    }
    fetchRequests()
  }, [])

  return (
    <section className="featured">
      <p className="section-eyebrow">FEATURED REQUESTS</p>
      <div className="section-header">
        <h2 className="section-heading">Community problems currently in motion</h2>
        <button className="section-btn" onClick={() => navigate("/explore")}>View full feed</button>
      </div>
      <div className="featured-grid">
        {requests.map((req) => (
          <div className="req-card" key={req.id}>
            <div className="req-tags">
              {(req.tags || []).map((t, j) => (
                <span key={j} className={`req-tag ${t.cls}`}>{t.label}</span>
              ))}
            </div>
            <h3 className="req-title">{req.title}</h3>
            <p className="req-desc">{req.desc}</p>
            {(req.extraTags || []).length > 0 && (
              <div className="req-tags req-extra-tags">
                {req.extraTags.map((t, j) => (
                  <span key={j} className={`req-tag ${t.cls}`}>{t.label}</span>
                ))}
              </div>
            )}
            <div className="req-footer">
              <div>
                <p className="req-author">{req.requester?.name || req.author}</p>
                <p className="req-meta">{req.location} • {req.helpers?.length || 0} helper interested</p>
              </div>
              <button
                className="req-open-btn"
                onClick={() => navigate(`/request/${req.id}`, { state: { request: req } })}
              >
                Open details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeaturedRequests

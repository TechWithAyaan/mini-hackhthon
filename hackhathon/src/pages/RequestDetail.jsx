import { useEffect, useState } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../firebase"
import { useAuth } from "../AuthContext"
import "./RequestDetail.css"

const RequestDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { userData } = useAuth()

  // Pehle navigation state se data lo (instant, no fetch needed)
  const [request, setRequest] = useState(location.state?.request || null)
  const [loading, setLoading] = useState(!location.state?.request)

  useEffect(() => {
    // Agar navigation state se data mil gaya to Firebase fetch ki zaroorat nahi
    if (location.state?.request) return

    const fetchRequest = async () => {
      try {
        const docRef = doc(db, "requests", id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setRequest({ id: docSnap.id, ...docSnap.data() })
        } else {
          setRequest(null)
        }
      } catch (err) {
        console.error("Error fetching request:", err)
        setRequest(null)
      } finally {
        setLoading(false)
      }
    }
    fetchRequest()
  }, [id])

  if (loading) {
    return (
      <div className="rd-page">
        <div className="rd-banner">
          <p className="rd-eyebrow">LOADING...</p>
          <h1 className="rd-heading">Fetching request details...</h1>
        </div>
      </div>
    )
  }

  if (!request) {
    return (
      <div className="rd-page">
        <div className="rd-banner">
          <p className="rd-eyebrow">NOT FOUND</p>
          <h1 className="rd-heading">Request not found</h1>
          <button className="rd-back-btn" onClick={() => navigate("/explore")}>← Back to Explore</button>
        </div>
      </div>
    )
  }

  const requester = request.requester || {}
  
  // Safely handle helpers whether it's an array or just a numeric count from Dashboard mock data
  let helpers = []
  if (Array.isArray(request.helpers)) {
    helpers = request.helpers
  } else if (typeof request.helpers === "number" || typeof request.helpers === "string") {
    // Generate dummy helper objects if it was just a count passed from Dashboard
    const count = parseInt(request.helpers)
    for(let i=0; i<count; i++) {
        helpers.push({ name: `Helper ${i+1}`, skills: "Willing to help", trust: 80 })
    }
  }

  const isOwner = userData?.name && (userData.name === requester.name || userData.name === request.author)

  return (
    <div className="rd-page">

      {/* Banner */}
      <div className="rd-banner">
        <p className="rd-eyebrow">REQUEST DETAIL</p>
        <div className="rd-banner-tags">
          {(request.tags || []).map((t, i) => (
            <span key={i} className={`rd-tag ${t.cls}`}>{t.label}</span>
          ))}
        </div>
        <h1 className="rd-heading">{request.title}</h1>
        <p className="rd-desc">{request.desc}</p>
      </div>

      {/* Body */}
      <div className="rd-body">

        {/* LEFT — AI Summary + Actions */}
        <div className="rd-left">
          <div className="rd-card">
            <p className="rd-card-eyebrow">AI SUMMARY</p>
            <h2 className="rd-card-heading">What this request needs</h2>
            <p className="rd-summary-text">
              {request.aiSummary || "Help needed for this request. Reach out to support the requester with your skills."}
            </p>
            <div className="rd-tags-row">
              {(request.extraTags || []).map((t, i) => (
                <span key={i} className={`rd-tag ${t.cls}`}>{t.label}</span>
              ))}
            </div>
          </div>

          <div className="rd-card">
            <p className="rd-card-eyebrow">ACTIONS</p>
            <div className="rd-actions">
              {!isOwner && <button className="rd-btn-primary">I can help</button>}
              {isOwner && <button className="rd-btn-outline">Mark as solved</button>}
            </div>
          </div>
        </div>

        {/* RIGHT — Requester + Helpers */}
        <div className="rd-right">
          <div className="rd-card">
            <p className="rd-card-eyebrow">REQUESTER</p>
            <h2 className="rd-card-heading">{requester.name || request.author || "Unknown"}</h2>
            <p className="rd-meta">{requester.location || request.location} • Trust {requester.trust || 0}%</p>
          </div>

          <div className="rd-card">
            <p className="rd-card-eyebrow">HELPERS</p>
            <h2 className="rd-card-heading">People ready to support</h2>
            {helpers.length === 0 ? (
              <p className="rd-no-helpers">No helpers yet. Be the first!</p>
            ) : (
              <div className="rd-helpers-list">
                {helpers.map((h, i) => (
                  <div className="rd-helper-row" key={i}>
                    <div className="rd-helper-avatar">{h.name.split(" ").map(n => n[0]).join("")}</div>
                    <div className="rd-helper-info">
                      <p className="rd-helper-name">{h.name}</p>
                      <p className="rd-helper-skills">{h.skills}</p>
                    </div>
                    <span className="rd-trust-badge">Trust {h.trust}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default RequestDetail

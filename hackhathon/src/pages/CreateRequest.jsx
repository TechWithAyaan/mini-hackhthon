import { useState } from "react"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"
import { collection, addDoc } from "firebase/firestore"
import { db } from "../firebase"
import "./CreateRequest.css"

const CreateRequest = () => {
  const { userData } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [tags, setTags] = useState("JavaScript, Debugging")
  const [category, setCategory] = useState("Web Development")
  const [urgency, setUrgency] = useState("High")
  const [loading, setLoading] = useState(false)

  // Check if user can create requests. 
  // Agar Firestore rules blocked hain (userData null hai), tab bhi allow karo.
  const canCreateRequest = !userData || userData.role === "Need Help" || userData.role === "Both"

  const handlePublish = async () => {
    if (!title || !desc) {
      alert("Please provide a title and description.")
      return
    }

    setLoading(true)
    try {
      // Process tags mapping
      const tagsArray = tags.split(",").map(t => {
        const label = t.trim()
        // assign a random generic class if it's not a known one (or we can just reuse a generic tag color)
        return { label, cls: "tag-" + label.toLowerCase().replace(/[^a-z0-9]/g, "") }
      }).filter(t => t.label !== "")

      const newRequest = {
        title,
        desc,
        category,
        urgency,
        location: userData?.location || "Remote",
        author: userData?.name || "Anonymous",
        requester: {
          name: userData?.name || "Anonymous",
          location: userData?.location || "Remote",
          trust: userData?.trustScore || 0
        },
        tags: tagsArray,
        extraTags: [],
        helpers: [],
        createdAt: new Date().toISOString()
      }

      await addDoc(collection(db, "requests"), newRequest)
      alert("Request published successfully!")
      navigate("/explore")
    } catch (error) {
      console.error("Error adding request: ", error)
      alert("Error publishing request. Please check your Firebase rules.")
    }
    setLoading(false)
  }

  if (!canCreateRequest) {
    return (
      <div className="cr-page">
        <div className="cr-banner">
          <p className="cr-eyebrow">ACCESS DENIED</p>
          <h1 className="cr-heading">You cannot create help requests</h1>
          <p className="cr-desc">
            Your account role is "Can Help". Only users with "Need Help" or "Both" roles can create requests.
          </p>
          <button className="cr-back-btn" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cr-page">
      <div className="cr-banner">
        <p className="cr-eyebrow">CREATE REQUEST</p>
        <h1 className="cr-heading">
          Turn a rough problem into a clear help<br />request.
        </h1>
        <p className="cr-desc">
          Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.
        </p>
      </div>

      <div className="cr-body">
        <div className="cr-form-card">
          <div className="cr-field">
            <label className="cr-label">Title</label>
            <input
              className="cr-input"
              type="text"
              placeholder="Need review on my JavaScript quiz app before submission"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div className="cr-field">
            <label className="cr-label">Description</label>
            <textarea
              className="cr-textarea"
              placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
              value={desc}
              onChange={e => setDesc(e.target.value)}
            />
          </div>

          <div className="cr-row">
            <div className="cr-field">
              <label className="cr-label">Tags (comma separated)</label>
              <input
                className="cr-input"
                type="text"
                placeholder="JavaScript, Debugging, Review"
                value={tags}
                onChange={e => setTags(e.target.value)}
              />
            </div>
            <div className="cr-field">
              <label className="cr-label">Category</label>
              <select className="cr-select" value={category} onChange={e => setCategory(e.target.value)}>
                <option>Web Development</option>
                <option>Design</option>
                <option>Career</option>
                <option>Community</option>
              </select>
            </div>
          </div>

          <div className="cr-bottom-row">
            <div className="cr-field cr-urgency-field">
              <label className="cr-label">Urgency</label>
              <select className="cr-select cr-urgency-select" value={urgency} onChange={e => setUrgency(e.target.value)}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="cr-actions">
              <button className="cr-btn-outline" type="button">Apply AI suggestions</button>
              <button 
                className="cr-btn-primary" 
                onClick={handlePublish}
                disabled={loading}
              >
                {loading ? "Publishing..." : "Publish request"}
              </button>
            </div>
          </div>
        </div>

        <div className="cr-ai-card">
          <p className="cr-ai-eyebrow">AI ASSISTANT</p>
          <h2 className="cr-ai-heading">Smart request<br />guidance</h2>
          <div className="cr-ai-list">
            <div className="cr-ai-row">
              <span className="cr-ai-label">Suggested category</span>
              <span className="cr-ai-val">Community</span>
            </div>
            <div className="cr-ai-row">
              <span className="cr-ai-label">Detected urgency</span>
              <span className="cr-ai-val">Low</span>
            </div>
            <div className="cr-ai-row cr-ai-row-align-top">
              <span className="cr-ai-label">Suggested tags</span>
              <span className="cr-ai-val cr-ai-muted">Add more detail for smarter tags</span>
            </div>
            <div className="cr-ai-row cr-ai-row-align-top cr-ai-row-last">
              <span className="cr-ai-label">Rewrite<br />suggestion</span>
              <span className="cr-ai-val cr-ai-muted">Start describing the challenge to generate a stronger version.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateRequest

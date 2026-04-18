import { useState } from "react"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"
import "./Messages.css"

const conversations = [
  {
    from: "Ayaan Faheem",
    to: "Sara Noor",
    text: "I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.",
    time: "09:45 AM",
  },
  {
    from: "Hassan Ali",
    to: "Ayaan Faheem",
    text: "Your event poster concept is solid. I would tighten the CTA and reduce the background texture.",
    time: "11:10 AM",
  },
]

const Messages = () => {
  const { userData } = useAuth()
  const navigate = useNavigate()
  const [to, setTo] = useState("Ayaan Faheem")
  const [message, setMessage] = useState("")

  const canSendHelp = userData?.role === "Can Help" || userData?.role === "Both"

  if (!canSendHelp) {
    return (
      <div className="msg-page">
        <div className="msg-banner">
          <p className="msg-eyebrow">ACCESS DENIED</p>
          <h1 className="msg-heading">You cannot send help messages</h1>
          <p className="msg-desc">
            Your account role is "Need Help". Only users with "Can Help" or "Both" roles can send help messages.
          </p>
          <button className="msg-back-btn" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="msg-page">

      {/* Banner */}
      <div className="msg-banner">
        <p className="msg-eyebrow">INTERACTION / MESSAGING</p>
        <h1 className="msg-heading">Keep support moving through direct<br />communication.</h1>
        <p className="msg-desc">
          Basic messaging gives helpers and requesters a clear follow-up path once a match happens.
        </p>
      </div>

      {/* Body */}
      <div className="msg-body">

        {/* LEFT — Conversation Stream */}
        <div className="msg-stream-card">
          <p className="msg-card-eyebrow">CONVERSATION STREAM</p>
          <h2 className="msg-card-heading">Recent messages</h2>
          <div className="msg-list">
            {conversations.map((c, i) => (
              <div className="msg-row" key={i}>
                <div className="msg-row-content">
                  <p className="msg-row-names">{c.from} → {c.to}</p>
                  <p className="msg-row-text">{c.text}</p>
                </div>
                <div className="msg-time-bubble">{c.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Send Message */}
        <div className="msg-send-card">
          <p className="msg-card-eyebrow">SEND MESSAGE</p>
          <h2 className="msg-send-heading">Start a<br />conversation</h2>

          <div className="msg-field">
            <label className="msg-label">To</label>
            <select className="msg-select" value={to} onChange={e => setTo(e.target.value)}>
              <option>Ayaan Faheem</option>
              <option>Sara Noor</option>
              <option>Hassan Ali</option>
            </select>
          </div>

          <div className="msg-field">
            <label className="msg-label">Message</label>
            <textarea
              className="msg-textarea"
              placeholder="Share support details, ask for files, or suggest next steps."
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <button className="msg-send-btn">Send</button>
        </div>

      </div>
    </div>
  )
}

export default Messages

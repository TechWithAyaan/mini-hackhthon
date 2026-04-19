import React from "react"
import "./Notifications.css"

const staticNotifications = [
  { id: 1, text: '"Need help" was marked as solved', subtext: "Status • Just now", status: "Unread" },
  { id: 2, text: 'Ayesha Khan offered help on "Need help"', subtext: "Match • Just now", status: "Unread" },
  { id: 3, text: 'Your request "Need help" is now live in the community feed', subtext: "Request • Just now", status: "Unread" },
  { id: 4, text: '"Need help making my portfolio responsive before demo day" was marked as solved', subtext: "Status • Just now", status: "Unread" },
  { id: 5, text: '"Need help making my portfolio responsive before demo day" was marked as solved', subtext: "Status • Just now", status: "Unread" },
  { id: 6, text: '"Need help making my portfolio responsive before demo day" was marked as solved', subtext: "Status • Just now", status: "Unread" },
  { id: 7, text: 'New helper matched to your responsive portfolio request', subtext: "Match • 12 min ago", status: "Unread" },
  { id: 8, text: 'Your trust score increased after a solved request', subtext: "Reputation • 1 hr ago", status: "Unread" },
  { id: 9, text: 'AI Center detected rising demand for interview prep', subtext: "Insight • Today", status: "Read" }
]

const Notifications = () => {
  return (
    <div className="notif-page">
      <div className="notif-banner">
        <p className="notif-eyebrow">NOTIFICATIONS</p>
        <h1 className="notif-heading">
          Stay updated on requests, helpers, and<br />trust signals.
        </h1>
      </div>

      <div className="notif-body">
        <div className="notif-card">
          <p className="notif-card-eyebrow">LIVE UPDATES</p>
          <h2 className="notif-card-heading">Notification feed</h2>
          
          <div className="notif-list">
            {staticNotifications.map((n) => (
              <div className="notif-item" key={n.id}>
                <div className="notif-content">
                  <p className="notif-text">{n.text}</p>
                  <p className="notif-subtext">{n.subtext}</p>
                </div>
                <div className="notif-status">
                  <span className={`notif-pill ${n.status === 'Unread' ? 'pill-unread' : 'pill-read'}`}>
                    {n.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications

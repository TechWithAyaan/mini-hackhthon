import "./Leaderboard.css"

const helpers = [
  {
    rank: 1,
    name: "Ayesha Khan",
    initials: "AK",
    avatarBg: "#1a6b58",
    skills: "Figma, UI/UX, HTML/CSS",
    trust: 92,
    contributions: 31,
    badges: "Design Ally • Fast Responder • Top Mentor",
    greenWidth: "82%",
  },
  {
    rank: 2,
    name: "Hassan Ali",
    initials: "HA",
    avatarBg: "#2d3748",
    skills: "JavaScript, React, Git/GitHub",
    trust: 88,
    contributions: 24,
    badges: "Code Rescuer • Bug Hunter",
    greenWidth: "72%",
  },
  {
    rank: 3,
    name: "Sara Noor",
    initials: "SN",
    avatarBg: "#e07b39",
    skills: "Python, Data Analysis",
    trust: 74,
    contributions: 11,
    badges: "Community Voice",
    greenWidth: "58%",
  },
]

const Leaderboard = () => {
  return (
    <div className="lb-page">
      <div className="lb-banner">
        <p className="lb-banner-eyebrow">LEADERBOARD</p>
        <h1 className="lb-banner-heading">
          Recognize the people who keep the<br />community moving.
        </h1>
        <p className="lb-banner-desc">
          Trust score, contribution count, and badges create visible momentum for reliable helpers.
        </p>
      </div>

      <div className="lb-body">
        <div className="lb-card">
          <p className="lb-card-eyebrow">TOP HELPERS</p>
          <h2 className="lb-card-heading">Rankings</h2>
          <div className="lb-list">
            {helpers.map((h, i) => (
              <div className="lb-row" key={i}>
                <div className="lb-avatar" style={{ backgroundColor: h.avatarBg }}>{h.initials}</div>
                <div className="lb-row-info">
                  <p className="lb-row-name">#{h.rank} {h.name}</p>
                  <p className="lb-row-skills">{h.skills}</p>
                </div>
                <div className="lb-row-stats">
                  <p className="lb-row-trust">{h.trust}%</p>
                  <p className="lb-row-contrib">{h.contributions} contributions</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lb-card">
          <p className="lb-card-eyebrow">BADGE SYSTEM</p>
          <h2 className="lb-card-heading">Trust and achievement</h2>
          <div className="lb-badge-list">
            {helpers.map((h, i) => (
              <div className="lb-badge-row" key={i}>
                <p className="lb-badge-name">{h.name}</p>
                <p className="lb-badge-tags">{h.badges}</p>
                <div className="lb-bar-track">
                  <div className="lb-bar-gold" style={{ width: "28%" }}></div>
                  <div className="lb-bar-green" style={{ width: h.greenWidth }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard

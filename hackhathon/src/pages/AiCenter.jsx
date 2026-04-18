import "./AiCenter.css"

const AiCenter = () => {
  return (
    <div className="ai-center-page">
      <div className="ai-center-container">
        
        {/* Header Block */}
        <section className="ai-header-block">
          <p className="ai-eyebrow">AI CENTER</p>
          <h1 className="ai-heading">See what the platform intelligence is noticing.</h1>
          <p className="ai-subtext">AI - like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
        </section>

        {/* Stats Row */}
        <section className="ai-stats-row">
          <div className="ai-stat-card">
            <p className="ai-stat-eyebrow">TREND PULSE</p>
            <h2 className="ai-stat-value">Web<br/>Development</h2>
            <p className="ai-stat-desc">Most common support area based on active community requests.</p>
          </div>
          <div className="ai-stat-card">
            <p className="ai-stat-eyebrow">URGENCY WATCH</p>
            <h2 className="ai-stat-value">1</h2>
            <p className="ai-stat-desc">Requests currently flagged high priority by the urgency detector.</p>
          </div>
          <div className="ai-stat-card">
            <p className="ai-stat-eyebrow">MENTOR POOL</p>
            <h2 className="ai-stat-value">2</h2>
            <p className="ai-stat-desc">Trusted helpers with strong response history and contribution signals.</p>
          </div>
        </section>

        {/* Recommendations */}
        <section className="ai-recs-block">
          <p className="ai-recs-eyebrow">AI RECOMMENDATIONS</p>
          <h2 className="ai-recs-heading">Requests needing attention</h2>
          
          <div className="ai-rec-cards-list">
            <div className="ai-rec-card">
              <h3 className="ai-rec-title">Need help making my portfolio responsive before demo day</h3>
              <p className="ai-rec-desc">Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.</p>
              <div className="ai-rec-tags">
                <span className="ai-tag">Web Development</span>
                <span className="ai-tag">High</span>
              </div>
            </div>

            <div className="ai-rec-card">
              <h3 className="ai-rec-title">Looking for Figma feedback on a volunteer event poster</h3>
              <p className="ai-rec-desc">A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.</p>
              <div className="ai-rec-tags">
                <span className="ai-tag">Design</span>
                <span className="ai-tag">Medium</span>
              </div>
            </div>

            <div className="ai-rec-card">
              <h3 className="ai-rec-title">Need mock interview support for internship applications</h3>
              <p className="ai-rec-desc">Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.</p>
              <div className="ai-rec-tags">
                <span className="ai-tag">Career</span>
                <span className="ai-tag">Low</span>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

export default AiCenter

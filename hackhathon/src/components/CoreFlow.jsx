import "./CoreFlow.css"

const steps = [
  {
    title: "Ask for help clearly",
    desc: "Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.",
  },
  {
    title: "Discover the right people",
    desc: "Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens.",
  },
  {
    title: "Track real contribution",
    desc: "Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.",
  },
]

const CoreFlow = () => {
  return (
    <section className="coreflow">
      <p className="section-eyebrow">CORE FLOW</p>
      <div className="section-header">
        <h2 className="section-heading">From struggling alone to solving together</h2>
        <button className="section-btn">Try onboarding AI</button>
      </div>
      <div className="coreflow-cards">
        {steps.map((s, i) => (
          <div className="coreflow-card" key={i}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CoreFlow

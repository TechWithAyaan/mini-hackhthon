import React, { useState } from "react"
import { useAuth } from "../AuthContext"
import "./Profile.css"

const Profile = () => {
  const { userData, user, updateIdentity } = useAuth()
  
  // Local state for editing profile, falling back to dummy data to match mockup perfectly
  const [name, setName] = useState(userData?.name || "Ayesha Khan")
  const [location, setLocation] = useState(userData?.location || "Karachi")
  const [skills, setSkills] = useState(userData?.skills || "Figma, UI/UX, HTML/CSS, Career Guidance")
  const [interests, setInterests] = useState(userData?.interests || "Hackathons, UI/UX, Community Building")
  
  const [saving, setSaving] = useState(false)
  
  const role = userData?.role || "Both"

  const handleSave = async () => {
    if (!updateIdentity) return
    setSaving(true)
    const success = await updateIdentity({ name, location, skills, interests })
    setSaving(false)
    if (success) {
      alert("Profile updated successfully!")
    } else {
      alert("Failed to update profile. Please try again.")
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-banner">
        <p className="profile-eyebrow">PROFILE</p>
        <h1 className="profile-heading">{name}</h1>
        <p className="profile-subheading">{role} • {location}</p>
      </div>

      <div className="profile-body">
        <div className="profile-grid">
          
          {/* Left Column */}
          <div className="profile-card">
            <p className="profile-card-eyebrow">PUBLIC PROFILE</p>
            <h2 className="profile-card-heading">Skills and reputation</h2>
            
            <div className="profile-stats">
              <div className="profile-stat-row">
                <span>Trust score</span>
                <span className="profile-stat-val">100%</span>
              </div>
              <div className="profile-stat-row">
                <span>Contributions</span>
                <span className="profile-stat-val">35</span>
              </div>
            </div>

            <div className="profile-tags-section">
              <h3 className="profile-tags-heading">Skills</h3>
              <div className="profile-tags-list">
                <span className="profile-skill-pill">Figma</span>
                <span className="profile-skill-pill">UI/UX</span>
                <span className="profile-skill-pill">HTML/CSS</span>
                <span className="profile-skill-pill">Career Guidance</span>
              </div>
            </div>

            <div className="profile-tags-section">
              <h3 className="profile-tags-heading">Badges</h3>
              <div className="profile-tags-list">
                <span className="profile-badge-pill">Design Ally</span>
                <span className="profile-badge-pill">Fast Responder</span>
                <span className="profile-badge-pill">Top Mentor</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="profile-card">
            <p className="profile-card-eyebrow">EDIT PROFILE</p>
            <h2 className="profile-card-heading">Update your identity</h2>

            <div className="profile-form">
              <div className="profile-form-row">
                <div className="profile-form-group">
                  <label>Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="profile-form-group">
                  <label>Location</label>
                  <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
              </div>

              <div className="profile-form-group">
                <label>Skills</label>
                <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} />
              </div>

              <div className="profile-form-group">
                <label>Interests</label>
                <input type="text" value={interests} onChange={(e) => setInterests(e.target.value)} />
              </div>

              <button 
                className="profile-save-btn" 
                onClick={handleSave} 
                disabled={saving}
              >
                {saving ? "Saving..." : "Save profile"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Profile

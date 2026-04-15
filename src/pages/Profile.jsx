import { useLocation, useNavigate } from "react-router-dom";
import "./Profile.css";
import { useState } from "react";

export default function Profile() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "user@domain.com";
  const role = location.state?.role || "student";
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: email,
    phone: "+1 (555) 123-4567",
    bio: "Passionate learner",
    dateJoined: "2025-01-15",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    alert("Profile updated successfully!");
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div>
          <h1>👤 User Profile</h1>
          <p>Manage your personal information</p>
        </div>
        <button className="back-btn" onClick={() => navigate(`/internal/${role}`, { state: { email, role } })}>← Back</button>
      </header>

      <div className="profile-container">
        <div className="profile-avatar">
          <div className="avatar-circle">{profileData.firstName[0]}{profileData.lastName[0]}</div>
          <button className="change-avatar">Change Avatar</button>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={profileData.firstName} onChange={handleChange} disabled={!isEditing} />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={profileData.lastName} onChange={handleChange} disabled={!isEditing} />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={profileData.email} onChange={handleChange} disabled={!isEditing} />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="phone" value={profileData.phone} onChange={handleChange} disabled={!isEditing} />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea name="bio" value={profileData.bio} onChange={handleChange} disabled={!isEditing} rows="4" />
            </div>

            <div className="form-actions">
              {!isEditing ? (
                <button className="btn-primary" onClick={() => setIsEditing(true)}>Edit Profile</button>
              ) : (
                <>
                  <button className="btn-primary" onClick={handleSave}>Save Changes</button>
                  <button className="btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              )}
            </div>
          </div>

          <div className="profile-section">
            <h2>Account Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Role</span>
                <span className="value">{role.toUpperCase()}</span>
              </div>
              <div className="info-item">
                <span className="label">Account Type</span>
                <span className="value">Premium</span>
              </div>
              <div className="info-item">
                <span className="label">Last Login</span>
                <span className="value">Today</span>
              </div>
              <div className="info-item">
                <span className="label">Date Joined</span>
                <span className="value">{profileData.dateJoined}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
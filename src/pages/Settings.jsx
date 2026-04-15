import { useLocation, useNavigate } from "react-router-dom";
import "./Settings.css";
import { useState } from "react";

export default function Settings() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "user@domain.com";
  const role = location.state?.role || "student";
  const [settings, setSettings] = useState({
    emailNotifications: true,
    inAppNotifications: true,
    smsAlerts: false,
    publicProfile: true,
    dataSharing: false,
    twoFactorAuth: true,
    theme: "light",
    language: "en"
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-page">
      <header className="settings-header">
        <div>
          <h1>⚙️ Settings</h1>
          <p>Manage your preferences</p>
        </div>
        <button className="back-btn" onClick={() => navigate(`/internal/${role}`, { state: { email, role } })}>← Back</button>
      </header>

      <div className="settings-container">
        <div className="settings-section">
          <h2>🔔 Notifications</h2>
          <div className="setting-item">
            <div>
              <h4>Email Notifications</h4>
              <p>Receive updates via email</p>
            </div>
            <input type="checkbox" checked={settings.emailNotifications} onChange={() => handleToggle("emailNotifications")} />
          </div>

          <div className="setting-item">
            <div>
              <h4>In-App Notifications</h4>
              <p>Get notifications in the platform</p>
            </div>
            <input type="checkbox" checked={settings.inAppNotifications} onChange={() => handleToggle("inAppNotifications")} />
          </div>

          <div className="setting-item">
            <div>
              <h4>SMS Alerts</h4>
              <p>Receive alerts via SMS</p>
            </div>
            <input type="checkbox" checked={settings.smsAlerts} onChange={() => handleToggle("smsAlerts")} />
          </div>
        </div>

        <div className="settings-section">
          <h2>🔐 Privacy & Security</h2>
          <div className="setting-item">
            <div>
              <h4>Public Profile</h4>
              <p>Allow users to view your profile</p>
            </div>
            <input type="checkbox" checked={settings.publicProfile} onChange={() => handleToggle("publicProfile")} />
          </div>

          <div className="setting-item">
            <div>
              <h4>Data Sharing</h4>
              <p>Share data for improvements</p>
            </div>
            <input type="checkbox" checked={settings.dataSharing} onChange={() => handleToggle("dataSharing")} />
          </div>

          <div className="setting-item">
            <div>
              <h4>Two-Factor Authentication</h4>
              <p>Add extra security layer</p>
            </div>
            <input type="checkbox" checked={settings.twoFactorAuth} onChange={() => handleToggle("twoFactorAuth")} />
          </div>
        </div>

        <div className="settings-section">
          <h2>📱 Display Preferences</h2>
          <div className="setting-item">
            <div>
              <h4>Theme</h4>
              <p>Choose display theme</p>
            </div>
            <select value={settings.theme} onChange={(e) => handleSelectChange("theme", e.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div className="setting-item">
            <div>
              <h4>Language</h4>
              <p>Select language</p>
            </div>
            <select value={settings.language} onChange={(e) => handleSelectChange("language", e.target.value)}>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-primary" onClick={handleSave}>Save Settings</button>
          <button className="btn-secondary" onClick={() => alert("Reset complete!")}>Reset to Defaults</button>
        </div>
      </div>
    </div>
  );
}
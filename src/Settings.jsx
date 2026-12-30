import { useState } from "react";

function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    fullName: "Elhamullah Ezatyar",
    email: "",
    phone: "",
    role: "System Administrator",
  });

  const [business, setBusiness] = useState({
    businessName: "",
    businessType: "",
    address: "",
    phone: "",
    email: "",
  });

  const [preferences, setPreferences] = useState({
    currency: "USD",
    language: "English",
    dateFormat: "DD/MM/YYYY",
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const tabs = [
    "Profile",
    "Business",
    "Preferences",
    "Security",
  ];

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    showMessage("Profile settings updated successfully.");
  };

  const handleBusinessSubmit = (e) => {
    e.preventDefault();
    showMessage("Business settings updated successfully.");
  };

  const handlePreferencesSubmit = (e) => {
    e.preventDefault();
    showMessage("Preferences updated successfully.");
  };

  const handleSecuritySubmit = (e) => {
    e.preventDefault();

    if (security.newPassword !== security.confirmPassword) {
      showMessage("New passwords do not match.");
      return;
    }

    if (security.newPassword.length < 8) {
      showMessage("Password must be at least 8 characters.");
      return;
    }

    showMessage("Security form validated. Password change requires backend setup.");

    setSecurity({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const updateProfile = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const updateBusiness = (e) => {
    setBusiness({ ...business, [e.target.name]: e.target.value });
  };

  const updatePreferences = (e) => {
    setPreferences({ ...preferences, [e.target.name]: e.target.value });
  };

  const updateSecurity = (e) => {
    setSecurity({ ...security, [e.target.name]: e.target.value });
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h2>System Settings</h2>
          <p>Manage your account and application preferences.</p>
        </div>
      </div>

      {message && (
        <div className="settings-message">
          {message}
        </div>
      )}

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <h3>Settings Menu</h3>

          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "settings-tab active" : "settings-tab"}
              onClick={() => {
                setActiveTab(tab);
                setMessage("");
              }}
            >
              <span>
                {tab === "Profile"
                  ? "♙"
                  : tab === "Business"
                  ? "▣"
                  : tab === "Preferences"
                  ? "⚙"
                  : "♢"}
              </span>
              {tab}
              {activeTab === tab && <i />}
            </button>
          ))}
        </aside>

        <section className="settings-content">
          {activeTab === "Profile" && (
            <form onSubmit={handleProfileSubmit}>
              <div className="settings-section-heading">
                <h3>Profile Information</h3>
                <p>Manage your personal account details.</p>
              </div>

              <div className="settings-form-grid">
                <div className="settings-field">
                  <label>Full Name</label>
                  <input
                    name="fullName"
                    value={profile.fullName}
                    onChange={updateProfile}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={profile.email}
                    onChange={updateProfile}
                  />
                </div>

                <div className="settings-field">
                  <label>Phone Number</label>
                  <input
                    name="phone"
                    placeholder="Enter phone number"
                    value={profile.phone}
                    onChange={updateProfile}
                  />
                </div>

                <div className="settings-field">
                  <label>System Role</label>
                  <input value={profile.role} readOnly />
                </div>
              </div>

              <button className="save-settings-btn" type="submit">
                Save Profile
              </button>
            </form>
          )}

          {activeTab === "Business" && (
            <form onSubmit={handleBusinessSubmit}>
              <div className="settings-section-heading">
                <h3>Business Information</h3>
                <p>Configure your trading business details.</p>
              </div>

              <div className="settings-form-grid">
                <div className="settings-field">
                  <label>Business Name</label>
                  <input
                    name="businessName"
                    placeholder="Enter business name"
                    value={business.businessName}
                    onChange={updateBusiness}
                  />
                </div>

                <div className="settings-field">
                  <label>Business Type</label>
                  <input
                    name="businessType"
                    placeholder="Enter business type"
                    value={business.businessType}
                    onChange={updateBusiness}
                  />
                </div>

                <div className="settings-field">
                  <label>Business Phone</label>
                  <input
                    name="phone"
                    placeholder="Enter business phone"
                    value={business.phone}
                    onChange={updateBusiness}
                  />
                </div>

                <div className="settings-field">
                  <label>Business Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter business email"
                    value={business.email}
                    onChange={updateBusiness}
                  />
                </div>

                <div className="settings-field full-width">
                  <label>Business Address</label>
                  <textarea
                    name="address"
                    placeholder="Enter business address"
                    rows="3"
                    value={business.address}
                    onChange={updateBusiness}
                  />
                </div>
              </div>

              <button className="save-settings-btn" type="submit">
                Save Business Details
              </button>
            </form>
          )}

          {activeTab === "Preferences" && (
            <form onSubmit={handlePreferencesSubmit}>
              <div className="settings-section-heading">
                <h3>Application Preferences</h3>
                <p>Customize your system display settings.</p>
              </div>

              <div className="settings-form-grid">
                <div className="settings-field">
                  <label>Currency</label>
                  <select
                    name="currency"
                    value={preferences.currency}
                    onChange={updatePreferences}
                  >
                    <option value="USD">US Dollar (USD)</option>
                    <option value="AFN">Afghan Afghani (AFN)</option>
                    <option value="EUR">Euro (EUR)</option>
                    <option value="AED">UAE Dirham (AED)</option>
                  </select>
                </div>

                <div className="settings-field">
                  <label>Language</label>
                  <select
                    name="language"
                    value={preferences.language}
                    onChange={updatePreferences}
                  >
                    <option value="English">English</option>
                    <option value="Dari">Dari</option>
                    <option value="Pashto">Pashto</option>
                  </select>
                </div>

                <div className="settings-field">
                  <label>Date Format</label>
                  <select
                    name="dateFormat"
                    value={preferences.dateFormat}
                    onChange={updatePreferences}
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </div>

              <button className="save-settings-btn" type="submit">
                Save Preferences
              </button>
            </form>
          )}

          {activeTab === "Security" && (
            <form onSubmit={handleSecuritySubmit}>
              <div className="settings-section-heading">
                <h3>Security Settings</h3>
                <p>Manage your account password.</p>
              </div>

              <div className="settings-form-grid security-grid">
                <div className="settings-field full-width">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    placeholder="Enter current password"
                    value={security.currentPassword}
                    onChange={updateSecurity}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    placeholder="Enter new password"
                    value={security.newPassword}
                    onChange={updateSecurity}
                    minLength="8"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm new password"
                    value={security.confirmPassword}
                    onChange={updateSecurity}
                    minLength="8"
                    required
                  />
                </div>
              </div>

              <button className="save-settings-btn" type="submit">
                Update Password
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default Settings;
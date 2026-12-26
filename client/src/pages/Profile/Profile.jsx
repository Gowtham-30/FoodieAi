import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCamera, FiCheck, FiMapPin, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "./Profile.css";

function Profile() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const [form, setForm] = useState(() => ({
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
    phone: user?.phone || "",
    profileImage: user?.profileImage || "",
  }));
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 1024 * 1024) {
      setError("Choose a PNG, JPG, or WebP photo under 1 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, profileImage: reader.result }));
      setError("");
      setNotice("");
    };
    reader.onerror = () => setError("We couldn't read that photo. Please choose another.");
    reader.readAsDataURL(file);
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await updateProfile(form);
      setNotice("Your profile is up to date.");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!isAuthenticated) {
    return <main className="profile-page"><section className="profile-card profile-locked"><span className="profile-lock-icon"><FiUser /></span><h1>Your table is waiting</h1><p>Log in to manage your account details and delivery address.</p><Link className="profile-primary" to="/login">Log in to your account</Link></section></main>;
  }

  const initials = (form.name || user?.name || "F").trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <main className="profile-page">
      <header className="profile-heading"><span className="profile-kicker">YOUR FOODIEAI ACCOUNT</span><h1>Make yourself <em>at home.</em></h1><p>Keep your details fresh so every delivery finds its way to you.</p></header>
      <div className="profile-layout">
        <aside className="profile-card profile-aside">
          <div className="profile-avatar-wrap">
            {form.profileImage ? <img className="profile-avatar" src={form.profileImage} alt="Your profile" /> : <div className="profile-avatar profile-avatar-placeholder">{initials}</div>}
            <label className="profile-camera" htmlFor="profile-photo" aria-label="Upload profile photo"><FiCamera /><input id="profile-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImage} /></label>
          </div>
          <h2>{form.name || "Foodie friend"}</h2><p className="profile-email-preview">{form.email || "Add your email address"}</p>
          <div className="profile-aside-note"><FiMapPin /><span>Thoughtful details make every delivery smoother.</span></div>
          <button className="profile-logout" type="button" onClick={logout}>Log out</button>
        </aside>
        <section className="profile-card profile-editor">
          <div className="profile-section-heading"><span className="profile-section-icon"><FiUser /></span><div><h2>Personal details</h2><p>Update your profile and delivery information.</p></div></div>
          {error && <p className="profile-message profile-error" role="alert">{error}</p>}
          {notice && <p className="profile-message profile-success" role="status"><FiCheck />{notice}</p>}
          <form onSubmit={saveProfile}>
            <div className="profile-fields">
              <label className="profile-field"><span>Full name</span><input required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
              <label className="profile-field"><span>Email address</span><input required type="email" maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
              <label className="profile-field"><span>Phone number <small>optional</small></span><input type="tel" maxLength={24} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Your contact number" /></label>
              <label className="profile-field profile-field-wide"><span>Delivery address</span><textarea maxLength={400} rows={4} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House, street, area, city and PIN code" /></label>
            </div>
            <div className="profile-form-footer"><small>Profile photos: JPG, PNG or WebP · max 1 MB</small><button className="profile-primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}<FiCheck /></button></div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Profile;
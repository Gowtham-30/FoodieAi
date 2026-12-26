import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiMail, FiLock, FiMapPin, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "../Auth.css";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(form);
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create your account. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page auth-register-page">
      <section className="auth-card">
        <div className="auth-art">
          <span className="auth-art-kicker">A GOOD THING STARTS HERE</span>
          <div className="auth-food-orbit">🥘</div>
          <h2>Make this your<br /><em>happy place.</em></h2>
          <p>Find a new favourite. Keep the classics close.</p>
          <span className="auth-art-stars">✦ · ✦ · ✦</span>
        </div>
        <div className="auth-form-side">
          <span className="auth-small-kicker">COME ON IN</span>
          <h1>Join the table.</h1>
          <p>A few details and we’ll get cooking.</p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <form onSubmit={submit}>
            <label className="auth-label">
              Your name
              <span className="auth-input-wrap">
                <FiUser />
                <input required maxLength={80} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </span>
            </label>
            <label className="auth-label">
              Email address
              <span className="auth-input-wrap">
                <FiMail />
                <input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              </span>
            </label>
            <label className="auth-label">
              Password
              <span className="auth-input-wrap">
                <FiLock />
                <input required minLength={8} type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" />
              </span>
            </label>
            <label className="auth-label">
              Delivery address <small>optional</small>
              <span className="auth-input-wrap">
                <FiMapPin />
                <input autoComplete="street-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Area, city and PIN code" />
              </span>
            </label>
            <label className="auth-label">
              Phone number <small>optional</small>
              <span className="auth-input-wrap">
                <FiMail />
                <input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Your contact number" />
              </span>
            </label>
            <button className="auth-submit" disabled={busy} type="submit">
              {busy ? "Setting your place…" : "Create my account"}
              <FiArrowRight />
            </button>
          </form>
          <div className="auth-bottom">
            Already one of us? <Link to="/login">Log in</Link>
          </div>
          <div className="auth-safe">
            🔒 Your details are always kept private.
          </div>
        </div>
      </section>
    </main>
  );
}

export default Register;
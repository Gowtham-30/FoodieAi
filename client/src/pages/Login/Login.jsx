import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "../Auth.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(form);
      navigate("/menu");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to log in. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-art">
          <span className="auth-art-kicker">PULL UP A CHAIR</span>
          <div className="auth-food-orbit">🍲</div>
          <h2>There’s always<br />room for <em>one more.</em></h2>
          <p>Your next comfort meal is just around the corner.</p>
          <span className="auth-art-stars">✦ · ✦ · ✦</span>
        </div>
        <div className="auth-form-side">
          <span className="auth-small-kicker">WELCOME BACK, FOODIE</span>
          <h1>Good to see you.</h1>
          <p>Log in and let’s get something lovely cooking.</p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <form onSubmit={submit}>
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
                <input required type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Your password" />
              </span>
            </label>
            <button className="auth-submit" disabled={busy} type="submit">
              {busy ? "Signing you in…" : "Log in to FoodieAI"}
              <FiArrowRight />
            </button>
          </form>
          <div className="auth-bottom">
            New to the table? <Link to="/register">Create an account</Link>
          </div>
          <div className="auth-safe">🔒 Your details are always kept private.</div>
        </div>
      </section>
    </main>
  );
}

export default Login;
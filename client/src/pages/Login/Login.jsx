import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventEvent?.();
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

  const style = { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc" };

  return (
    <main style={{ maxWidth: "420px", margin: "60px auto", padding: "20px" }}>
      <form onSubmit={submit} style={{ background: "white", borderRadius: "12px", padding: "30px", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }}>
        <h1 style={{ marginBottom: "20px" }}>Log in</h1>
        {error && <p role="alert" style={{ color: "#b00020", marginBottom: "15px" }}>{error}</p>}
        <label>Email</label>
        <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ ...style, margin: "8px 0 16px" }} />
        <label>Password</label>
        <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ ...style, margin: "8px 0 20px" }} />
        <button disabled={busy} type="submit" style={{ width: "100%", border: 0, borderRadius: "8px", padding: "13px", background: "#ff5722", color: "white", fontWeight: "bold" }}>
          {busy ? "Logging in…" : "Log in"}
        </button>
        <p style={{ marginTop: "18px", textAlign: "center" }}>New customer? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}

export default Login;
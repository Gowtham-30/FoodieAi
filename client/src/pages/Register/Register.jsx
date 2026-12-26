import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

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
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create your account. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const inputStyle = { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc", margin: "8px 0 16px" };

  return (
    <main style={{ maxWidth: "480px", margin: "40px auto", padding: "20px" }}>
      <form onSubmit={submit} style={{ background: "white", borderRadius: "12px", padding: "30px", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }}>
        <h1 style={{ marginBottom: "20px" }}>Create account</h1>
        {error && <p role="alert" style={{ color: "#b00020", marginBottom: "15px" }}>{error}</p>}
        <label>Full name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
        <label>Email</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
        <label>Password</label><input required minLength={8} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={inputStyle} />
        <label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
        <label>Address</label><textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} style={{ ...inputStyle, minHeight: "80px" }} />
        <button disabled={busy} type="submit" style={{ width: "100%", border: 0, borderRadius: "8px", padding: "13px", background: "#ff5722", color: "white", fontWeight: "bold" }}>
          {busy ? "Creating account…" : "Register"}
        </button>
        <p style={{ marginTop: "18px", textAlign: "center" }}>Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}

export default Register;
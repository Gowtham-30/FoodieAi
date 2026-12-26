import { Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function Profile() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <main style={{ maxWidth: "700px", margin: "60px auto", padding: "20px", textAlign: "center" }}>
        <h1>Sign in to view your profile</h1>
        <p style={{ margin: "20px" }}><Link to="/login">Log in</Link></p>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <section style={{ background: "white", borderRadius: "12px", padding: "30px" }}>
        <h1>👤 Profile</h1>
        <p style={{ marginTop: "20px" }}><b>Name:</b> {user?.name || "Customer"}</p>
        <p style={{ marginTop: "10px" }}><b>Email:</b> {user?.email || "Not available"}</p>
        {user?.phone && <p style={{ marginTop: "10px" }}><b>Phone:</b> {user.phone}</p>}
        {user?.address && <p style={{ marginTop: "10px" }}><b>Address:</b> {user.address}</p>}
        <button type="button" onClick={logout} style={{ marginTop: "20px", background: "#ff5722", color: "white", border: 0, borderRadius: "8px", padding: "10px 16px" }}>Log out</button>
      </section>
    </main>
  );
}

export default Profile;
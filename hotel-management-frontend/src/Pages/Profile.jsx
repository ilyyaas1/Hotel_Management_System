import { useState, useEffect } from "react";
import { useAuth } from "../Contexts/AuthContext";
import axiosClient from "../api/axiosClient";
import "../styles/Profile.css";

export default function Profile() {
  const { user, loading, logout } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, [user]);
  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await axiosClient.put("/users/update", {
        name,
        email,
      });

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "900px" }}>
      <div className="row g-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="profile-header">
                <div className="avatar">
                  {(name || "U").charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="m-0">{name || "Your Name"}</h4>
                  <div className="muted">{email || "you@example.com"}</div>
                </div>
                <div className="ms-auto">
                  <button className="btn btn-outline-danger" onClick={logout}>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {message && (
          <div className="col-12">
            <div className="alert alert-info">{message}</div>
          </div>
        )}

        <div className="col-12 col-md-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="card-title-sm mb-2">Account Details</div>
              <form onSubmit={handleUpdate}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email || ""}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled
                  />
                  <div className="form-text">Email changes are disabled</div>
                </div>

                <div className="d-flex justify-content-end">
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="card-title-sm mb-2">Quick Actions</div>
              <div className="d-grid gap-2">
                <a href="/rooms" className="btn btn-outline-primary">
                  Browse Rooms
                </a>
                <a href="/rooms" className="btn btn-outline-secondary">
                  Make a Booking
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// --- 1. MOCK DATA (Replace this with your API call later) ---
const INITIAL_ROOMS = [
  {
    id: 101,
    number: "101",
    type: "Single Standard",
    status: "clean",
    guest: null,
  },
  {
    id: 102,
    number: "102",
    type: "Double Deluxe",
    status: "dirty",
    guest: null,
  },
  {
    id: 103,
    number: "103",
    type: "Suite",
    status: "occupied",
    guest: "Mr. John Doe",
  },
  {
    id: 104,
    number: "104",
    type: "Single Standard",
    status: "maintenance",
    guest: null,
  },
  {
    id: 105,
    number: "105",
    type: "Double Deluxe",
    status: "clean",
    guest: null,
  },
  {
    id: 106,
    number: "106",
    type: "Suite",
    status: "occupied",
    guest: "Mrs. Sarah Smith",
  },
];

// --- 2. HELPER COMPONENTS ---

// A. The Stat Card (Top Row)
const StatCard = ({ title, value, icon, color }) => (
  <div className="col-md-3">
    <div
      className={`card p-3 d-flex flex-row align-items-center justify-content-between bg-${color} bg-opacity-10`}
      style={{ borderLeft: `4px solid var(--bs-${color})` }}
    >
      <div>
        <h6 className={`text-${color} mb-1`}>{title}</h6>
        <h3 className={`mb-0 fw-bold text-${color}`}>{value}</h3>
      </div>
      <div
        className={`bg-${color} text-white rounded-circle p-3 d-flex align-items-center justify-content-center`}
        style={{ width: "60px", height: "60px" }}
      >
        <i className={`bi ${icon} fs-3`}></i>
      </div>
    </div>
  </div>
);

// B. The Room Card (The Grid Items)
const RoomCard = ({ room }) => {
  // Determine color scheme based on status
  const getStatusConfig = (status) => {
    switch (status) {
      case "clean":
        return {
          color: "success",
          icon: "bi-check-circle-fill",
          label: "Available",
        };
      case "dirty":
        return { color: "warning", icon: "bi-broom", label: "Needs Cleaning" };
      case "occupied":
        return { color: "primary", icon: "bi-person-fill", label: "Occupied" };
      case "maintenance":
        return { color: "danger", icon: "bi-tools", label: "Maintenance" };
      default:
        return { color: "secondary", icon: "bi-question", label: "Unknown" };
    }
  };

  const config = getStatusConfig(room.status);

  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">
        {/* Color Strip at top */}
        <div
          className={`w-100 bg-${config.color}`}
          style={{ height: "5px" }}
        ></div>

        <div className="card-header bg-white d-flex justify-content-between align-items-center py-3 border-0">
          <div>
            <div className="fs-4 fw-bold text-dark">{room.number}</div>
            <div
              className="text-muted small text-uppercase"
              style={{ letterSpacing: "1px" }}
            >
              {room.type}
            </div>
          </div>
          <span
            className={`badge bg-${config.color} bg-opacity-25 text-${config.color} px-3 py-2 rounded-pill`}
          >
            <i className={`bi ${config.icon} me-1`}></i> {config.label}
          </span>
        </div>

        <div className="card-body text-center d-flex flex-column justify-content-center py-4">
          {room.status === "occupied" ? (
            // Occupied State
            <>
              <div
                className="bg-primary bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{ width: "60px", height: "60px" }}
              >
                <span className="fw-bold text-primary fs-4">
                  {room.guest.charAt(0)}
                </span>
              </div>
              <h6 className="card-title fw-bold text-dark">{room.guest}</h6>
              <small className="text-muted">Check-out: Tomorrow</small>
            </>
          ) : (
            // Vacant State
            <>
              <i
                className={`bi bi-door-open text-muted display-4 mb-2 opacity-25`}
              ></i>
              <p className="card-text text-muted small">
                {room.status === "dirty"
                  ? "Housekeeping Required"
                  : "Ready for Guest"}
              </p>
            </>
          )}
        </div>

        <div className="card-footer bg-white border-0 d-flex justify-content-between pt-0 pb-3">
          <button className="btn btn-sm btn-outline-dark flex-fill me-2">
            <i className="bi bi-gear me-1"></i> Manage
          </button>
          {room.status === "dirty" && (
            <button
              className="btn btn-sm btn-warning text-white"
              title="Mark Clean"
            >
              <i className="bi bi-check-lg"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 3. MAIN PAGE COMPONENT ---
const RoomDashboard = () => {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [filter, setFilter] = useState("all");

  // Filter Logic
  const filteredRooms = rooms.filter((room) => {
    if (filter === "all") return true;
    return room.status === filter;
  });

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">Room Status Overview</h2>
        <button className="btn btn-primary shadow-sm">
          <i className="bi bi-plus-lg me-2"></i>Add Room
        </button>
      </div>

      {/* STATS ROW */}
      <div className="row g-3 mb-4">
        <StatCard
          title="Total Rooms"
          value={rooms.length}
          icon="bi-building"
          color="dark"
        />
        <StatCard
          title="Available"
          value={rooms.filter((r) => r.status === "clean").length}
          icon="bi-check-circle"
          color="success"
        />
        <StatCard
          title="Occupied"
          value={rooms.filter((r) => r.status === "occupied").length}
          icon="bi-people"
          color="primary"
        />
        <StatCard
          title="Dirty"
          value={rooms.filter((r) => r.status === "dirty").length}
          icon="bi-broom"
          color="warning"
        />
      </div>

      {/* FILTER BAR */}
      <div className="card p-3 mb-4 border-0 shadow-sm">
        <div className="row g-3 align-items-center">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search room or guest..."
              />
            </div>
          </div>
          <div className="col-md-3">
            <select
              className="form-select bg-light"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="clean">Available Clean</option>
              <option value="dirty">Vacant Dirty</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      {/* ROOM GRID */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
};

export default RoomDashboard;

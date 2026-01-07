import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import axiosClient from "../api/axiosClient";
import { useEffect } from "react";
import { useRoomContext } from "../Contexts/RoomContext";
import { StatCard, RoomCard } from "./RoomCard";
import { useAuth } from "../Contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { rooms } = useRoomContext();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== "admin") {
    navigate("/");
  }

  const [filter, setFilter] = useState("all");

  // Filter Logic
  const filteredRooms = rooms.filter((room) => {
    if (filter === "all") return true;
    return room.available === filter;
  });

  if (!rooms) {
    return <div>Loading...</div>;
  }
  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">Room Status Overview</h2>
        <button className="btn btn-primary shadow-sm">
          <i className="bi bi-plus-lg me-2"></i>Add Room
        </button>
      </div>

      <div className="row g-3 mb-4">
        <StatCard
          title="Total Rooms"
          value={rooms.length}
          icon="bi-building"
          color="dark"
        />
        <StatCard
          title="Available"
          value={rooms.filter((r) => r.available === true).length}
          icon="bi-check-circle"
          color="success"
        />
        <StatCard
          title="Occupied"
          value={rooms.filter((r) => r.available === false).length}
          icon="bi-people"
          color="primary"
        />
      </div>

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
              <option value="clean">Available </option>
              <option value="occupied">Occupied</option>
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

export default Dashboard;

import React, { useState,useEffect} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import axiosClient from "../api/axiosClient";


export const StatCard = ({ title, value, icon, color }) => (
    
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
export const RoomCard = ({ room }) => {
  const getStatusConfig = (status) => {
    if (status) {
      return {
        color: "success",
        icon: "bi-check-circle-fill",
        label: "Available",
      };
    } else {
      return { color: "primary", icon: "bi-person-fill", label: "Occupied" };
    }
  };

  const config = getStatusConfig(room.available);

  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">
        <div
          className={`w-100 bg-${config.color}`}
          style={{ height: "5px" }}
        ></div>

        <div className="card-header bg-white d-flex justify-content-between align-items-center py-3 border-0">
          <div>
            <div className="fs-4 fw-bold text-dark">{room.roomNumber}</div>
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
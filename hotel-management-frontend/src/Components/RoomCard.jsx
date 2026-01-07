import React from "react";
import roomImage from "../assets/roomVIP.jpg";
import { useNavigate } from "react-router-dom";
import { Users, Bed, Star, Wifi, Coffee, Wind, Tv, Heart } from "lucide-react";

const RoomCard = ({
  id,
  available,
  description,
  price,
  roomNumber,
  roomType,
  beds,
  amenities,
}) => {
  const navigate = useNavigate();

  const amenityIcons = {
    Wifi: Wifi,
    TV: Tv,
    AC: Wind,
    Coffee: Coffee,
  };
  function onBook(id) {
    navigate(`/roomDetails/${id}`);
  }
  function onView(id) {
    navigate(`/roomDetails/${id}`);
  }

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="position-relative">
          <img
            src={roomImage}
            className="card-img-top"
            style={{ height: "250px", objectFit: "cover" }}
            alt={roomType || "Room"}
          />
          <button className="btn btn-light position-absolute top-0 end-0 m-3 rounded-circle p-2">
            <Heart size={20} />
          </button>
          {!available && (
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            >
              <span className="badge bg-danger fs-6">Not Available</span>
            </div>
          )}
          <span className="badge bg-primary position-absolute bottom-0 start-0 m-3">
            {roomType}
          </span>
        </div>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{roomNumber}</h5>
            <span className="badge bg-warning text-dark">
              <Star size={14} fill="currentColor" /> {4.5}
            </span>
          </div>
          <div className="d-flex gap-3 text-muted small mb-3">
            <span>
              <Bed size={16} /> {beds} Bed{beds > 1 ? "s" : ""}
            </span>
            <span>
              <Users size={16} /> Up to {3}
            </span>
            <span>{65}</span>
          </div>
          <div className="d-flex flex-wrap gap-2 mb-3">
            {amenities.slice(0, 4).map((amenity, idx) => {
              const Icon = amenityIcons[amenity] || Coffee;
              return (
                <span key={idx} className="badge bg-light text-dark">
                  <Icon size={12} /> {amenity}
                </span>
              );
            })}
          </div>
          <div className="d-flex justify-content-between align-items-center border-top pt-3">
            <div>
              <h3 className="text-primary mb-0">${price}</h3>
              <small className="text-muted">/night</small>
            </div>
            <div className="d-flex gap-2">
              <button
                onClick={() => onView(id)}
                className="btn btn-outline-secondary"
              >
                View
              </button>
              <button
                onClick={() => onBook(id)}
                disabled={!available}
                className={`btn ${available ? "btn-primary" : "btn-secondary"}`}
              >
                {available ? "Book" : "Unavailable"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RoomCard;

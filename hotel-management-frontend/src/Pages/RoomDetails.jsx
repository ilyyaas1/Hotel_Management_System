import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useRoomContext } from "../Contexts/RoomContext";
import { useAuth } from "../Contexts/AuthContext";
import BookingModal from "../Components/BookingModal";

const RoomDetails = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const { rooms, loading } = useRoomContext();
  const { user } = useAuth();
  const [showModal, setShowModal] = React.useState(false);

  const room = rooms.find((r) => r.id.toString() === roomId);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading room details...</span>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="container text-center mt-5">
        <h2>Room not found</h2>
        <Link to="/rooms" className="btn btn-primary mt-3">
          Back to Rooms
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Navigation Breadcrumb */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/rooms">Rooms</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {room.roomType}
          </li>
        </ol>
      </nav>

      <div className="row">
        {/* Left: Image */}
        <div className="col-md-6 mb-4">
          <div className="card shadow border-0">
            <img
              src={
                room.photoUrl ||
                "https://dummyimage.com/600x400/000/fff&text=Hotel+Room"
              }
              alt={room.roomType}
              className="img-fluid rounded"
              style={{ width: "100%", height: "400px", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Right: Details */}
        <div className="col-md-6">
          <div className="ps-md-4">
            <h2 className="display-5 fw-bold">{room.roomType}</h2>
            <h3 className="text-success my-3">
              ${room.price} <span className="text-muted fs-6">/ night</span>
            </h3>

            <p className="lead text-muted">
              {room.description ||
                "Experience luxury and comfort in this well-furnished room, equipped with all modern amenities for your stay."}
            </p>

            <hr />
            <h5 className="mb-3">Room Amenities</h5>
            <div className="row">
              <div className="col-6 mb-2">📶 Free Wi-Fi</div>
              <div className="col-6 mb-2">❄️ Air Conditioning</div>
              <div className="col-6 mb-2">📺 Smart TV</div>
              <div className="col-6 mb-2">🚿 Hot Shower</div>
              <div className="col-6 mb-2">☕ Coffee Maker</div>
              <div className="col-6 mb-2">🔒 Safe Box</div>
            </div>

            <hr />

            {/* Action Buttons */}
            <div className="d-grid gap-2 mt-4">
              <button
                className="btn btn-primary"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
              <BookingModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                roomId={room.id}
              />
              <Link to="/rooms" className="btn btn-outline-secondary">
                View Other Rooms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../Contexts/AuthContext";

const Booking = () => {
  const { roomId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);

  const [bookingData, setBookingData] = useState({
    checkInDate: "",
    checkOutDate: "",
    guestCount: 1,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!user) {
      alert("You must be logged in to book a room.");
      navigate("/login");
      return;
    }
    if (
      new Date(bookingData.checkInDate) >= new Date(bookingData.checkOutDate)
    ) {
      setError("Check-out date must be after Check-in date.");
      setLoading(false);
      return;
    }
    if(confirm){
      navigate("/BookingPage");
    }
    const payload = {
      roomId: roomId,
      userId: user.id,
      checkInDate: bookingData.checkInDate,
      checkOutDate: bookingData.checkOutDate,
      status: "PENDING",
    };

    try {
      const response = await axiosClient.post("/reservations/create", payload);
      console.log("Booking Success:", response.data);
      navigate("/profile");
    } catch (err) {
      console.error("Booking failed:", err);
      setError(err.response?.data?.message || "Failed to create reservation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4>Confirm Your Reservation</h4>
            </div>
            <div className="card-body">
              {/* Room Info Summary */}
              <div className="alert alert-info">
                <strong>Booking Room #{roomId}</strong>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Check-In Date */}
                <div className="mb-3">
                  <label className="form-label">Check-In Date</label>
                  <input
                    type="date"
                    name="checkInDate"
                    className="form-control"
                    required
                    min={new Date().toISOString().split("T")[0]} // Disable past dates
                    onChange={handleChange}
                  />
                </div>

                {/* Check-Out Date */}
                <div className="mb-3">
                  <label className="form-label">Check-Out Date</label>
                  <input
                    type="date"
                    name="checkOutDate"
                    className="form-control"
                    required
                    onChange={handleChange}
                  />
                </div>

                {/* Error Message Display */}
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Submit Button */}
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-success btn-lg"
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "Confirm Booking"}
                    
                    {setConfirm(true)}

                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

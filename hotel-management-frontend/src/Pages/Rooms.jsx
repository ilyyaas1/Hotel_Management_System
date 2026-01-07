import React from "react";
import RoomList from "../Components/RoomList";
import NavBar from "../Components/NavBar";

export default function Rooms() {
  return (
    <div className="container my-4">
      <div>
        <NavBar />
      </div>
      <div className="mb-3">
        <h2 className="fw-bold">Find Your Room</h2>
        <p className="text-muted">Browse available rooms and book in seconds</p>
      </div>
      <RoomList />
    </div>
  );
}

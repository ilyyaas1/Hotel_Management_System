import React, { useEffect, useMemo, useState } from "react";
import { useRoomContext } from "../Contexts/RoomContext";
import RoomCard from "./RoomCard";
import "../styles/Rooms.css";

export default function RoomList() {
  const { rooms, fetchRooms, loading } = useRoomContext();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [availability] = useState("all");

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const roomTypes = useMemo(() => {
    const types = new Set((rooms || []).map((r) => r.roomType).filter(Boolean));
    return ["all", ...Array.from(types)];
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    let list = rooms || [];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          String(r.roomNumber || "")
            .toLowerCase()
            .includes(q) ||
          String(r.roomType || "")
            .toLowerCase()
            .includes(q) ||
          String(r.description || "")
            .toLowerCase()
            .includes(q)
      );
    }
    if (typeFilter !== "all") {
      list = list.filter((r) => r.roomType === typeFilter);
    }
    list = [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    return list;
  }, [rooms, search, typeFilter, availability]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading rooms...</span>
        </div>
      </div>
    );
  }

  if (!rooms || rooms.length === 0) {
    return <div className="text-center mt-5">No rooms available yet...</div>;
  }

  const roomCards = filteredRooms.map((room) => (
    <RoomCard
      key={room.id}
      id={room.id}
      available={room.available}
      description={room.description}
      price={room.price}
      roomNumber={room.roomNumber}
      roomType={room.roomType}
      beds={2}
      amenities={["Wifi", "TV", "AC", "Coffee"]}
    />
  ));

  return (
    <>
      <div className="container my-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3">
          <h2 className="mb-3 mb-md-0">Rooms</h2>
          <div className="text-muted">{filteredRooms.length} results</div>
        </div>
        <div className="card p-3 mb-4 border-0 shadow-sm rooms-filters">
          <div className="row g-3 align-items-center">
            <div className="col-12 col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Search by number, type, description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-12 col-md-6">
              <select
                className="form-select"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                {roomTypes.map((t) => (
                  <option key={t} value={t}>
                    {t === "all" ? "All types" : t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="row">{roomCards}</div>
      </div>
    </>
  );
}

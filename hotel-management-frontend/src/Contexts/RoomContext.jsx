import React, { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export const RoomContext = createContext();

export const useRoomContext = () => {
  return useContext(RoomContext);
};

export function RoomProvider({ children }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await axiosClient.get("/rooms");
      setRooms(response.data);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoomById = async (id) => {
    try {
      const response = await axiosClient.get(`/rooms/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error("Failed to fetch room:", error);
      return {
        success: false,
        error: error.response?.data?.message || "An error occurred",
      };
    }
  };

  // --- Admin Functionalities ---

  const addRoom = async (roomData) => {
    try {
      const response = await axiosClient.post("/rooms/add", roomData);

      setRooms((prevRooms) => [...prevRooms, response.data]);

      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to add room",
      };
    }
  };

  const updateRoom = async (id, roomData) => {
    try {
      const response = await axiosClient.put(`/rooms/update/${id}`, roomData);

      setRooms((prevRooms) =>
        prevRooms.map((room) => (room.id === id ? response.data : room))
      );

      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to update room",
      };
    }
  };

  const deleteRoom = async (id) => {
    try {
      await axiosClient.delete(`/rooms/delete/${id}`);

      setRooms((prevRooms) => prevRooms.filter((room) => room.id !== id));

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to delete room",
      };
    }
  };

  const value = {
    rooms,
    loading,
    fetchRooms,
    fetchRoomById,
    addRoom,
    updateRoom,
    deleteRoom,
  };

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
}

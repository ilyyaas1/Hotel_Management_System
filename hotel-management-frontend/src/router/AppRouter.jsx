import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "../Contexts/AuthContext";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Profil from "../Pages/Profile";
import Rooms from "../Pages/Rooms";
import { RoomProvider } from "../Contexts/RoomContext";
import Booking from "../Pages/Booking";
import RoomPageTest from "../Pages/RoomPageTest";
import RoomDetails from "../Pages/RoomDetails";
import Dashboard from "../admin/Dashboard";

export default function AppRouter() {
  return (
    <AuthProvider>
      <RoomProvider>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profil />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/book/:roomId" element={<Booking />} />
          <Route path="/roomDetails/:roomId" element={<RoomDetails />} />
          <Route path="/roomPageTest" element={<RoomPageTest />} />
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/admin/dashboard" element={
            <AdminRoute><Dashboard /></AdminRoute> 
          }>
            
          </Route>
        </Routes>
      </RoomProvider>
    </AuthProvider>
  );
}

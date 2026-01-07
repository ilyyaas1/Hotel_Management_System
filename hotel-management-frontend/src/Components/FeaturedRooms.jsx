 import { useNavigate } from "react-router-dom";
 import { useRoomContext } from "../Contexts/RoomContext";
 import "../styles/Home.css";
 
 export default function FeaturedRooms() {
   const { rooms, loading } = useRoomContext();
   const navigate = useNavigate();
 
   const featured = rooms && rooms.length > 0 ? rooms.slice(0, 3) : [];
 
   return (
     <section className="section">
       <div className="container">
         <div className="text-center mb-4">
           <h2 className="section-title">Featured Rooms</h2>
           <p className="section-subtitle">Popular picks guests love</p>
         </div>
 
         {loading && (
           <div className="d-flex justify-content-center align-items-center">
             <div className="spinner-border text-primary" role="status">
               <span className="visually-hidden">Loading...</span>
             </div>
           </div>
         )}
 
         {!loading && featured.length === 0 && (
           <div className="text-center text-muted">No rooms available yet</div>
         )}
 
         <div className="row g-4">
           {featured.map((room) => (
             <div key={room.id} className="col-12 col-md-4">
               <div className="card h-100 border-0 shadow-sm">
                 <img
                   src={
                     room.photoUrl ||
                     "https://images.unsplash.com/photo-1560067174-89490f4983cd?q=80&w=1200&auto=format&fit=crop"
                   }
                   className="card-img-top"
                   alt={room.roomType || "Room"}
                   style={{ height: 200, objectFit: "cover" }}
                 />
                 <div className="card-body">
                   <h5 className="card-title">{room.roomType}</h5>
                   <p className="card-text text-muted">
                     {room.description || "Comfortable room with essential amenities."}
                   </p>
                   <div className="d-flex justify-content-between align-items-center">
                     <span className="fw-bold">${room.price}/night</span>
                     <div className="d-flex gap-2">
                       <button
                         className="btn btn-outline-secondary btn-sm"
                         onClick={() => navigate(`/roomDetails/${room.id}`)}
                       >
                         View Details
                       </button>
                       <button
                         className="btn btn-primary btn-sm"
                         onClick={() => navigate(`/book/${room.id}`)}
                       >
                         Book Now
                       </button>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           ))}
         </div>
 
         <div className="text-center mt-4">
           <button className="btn btn-outline-primary" onClick={() => navigate("/rooms")}>
             Browse All Rooms
           </button>
         </div>
       </div>
     </section>
   );
 }

 import "../styles/Home.css";
 import { useRoomContext } from "../Contexts/RoomContext";
 
 export default function Stats() {
   const { rooms } = useRoomContext();
   const totalRooms = rooms ? rooms.length : 0;
   const availableRooms = rooms ? rooms.filter((r) => r.available).length : 0;
 
   return (
     <section className="section section-dark">
       <div className="container">
         <div className="row text-center g-4">
           <div className="col-12 col-md-3">
             <div className="stats-value">{totalRooms}</div>
             <div>Rooms</div>
           </div>
           <div className="col-12 col-md-3">
             <div className="stats-value">{availableRooms}</div>
             <div>Available Today</div>
           </div>
           <div className="col-12 col-md-3">
             <div className="stats-value">4.8/5</div>
             <div>Avg Rating</div>
           </div>
           <div className="col-12 col-md-3">
             <div className="stats-value">24/7</div>
             <div>Support</div>
           </div>
         </div>
       </div>
     </section>
   );
 }

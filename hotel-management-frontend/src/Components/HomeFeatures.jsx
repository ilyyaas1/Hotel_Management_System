 import { Bed, CalendarDays, ShieldCheck, Wifi, Coffee, Users } from "lucide-react";
 import "../styles/Home.css";
 
 export default function HomeFeatures() {
   return (
     <section className="section section-muted">
       <div className="container">
         <div className="text-center mb-4">
           <h2 className="section-title">Everything You Need</h2>
           <p className="section-subtitle">Manage rooms, reservations, and guests with ease</p>
         </div>
         <div className="row g-4">
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><Bed size={24} /></div>
                 <h5 className="mb-2">Room Management</h5>
                 <p className="text-muted">Create, update, and categorize rooms with clear availability status.</p>
               </div>
             </div>
           </div>
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><CalendarDays size={24} /></div>
                 <h5 className="mb-2">Smart Booking</h5>
                 <p className="text-muted">Fast reservation flow with date validation and secure user handling.</p>
               </div>
             </div>
           </div>
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><ShieldCheck size={24} /></div>
                 <h5 className="mb-2">Secure Access</h5>
                 <p className="text-muted">Authentication and profile management for safe operations.</p>
               </div>
             </div>
           </div>
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><Wifi size={24} /></div>
                 <h5 className="mb-2">Amenities Tracking</h5>
                 <p className="text-muted">Track key amenities to improve guest experience and upsell.</p>
               </div>
             </div>
           </div>
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><Coffee size={24} /></div>
                 <h5 className="mb-2">Comfort First</h5>
                 <p className="text-muted">Showcase room highlights and perks clearly for quick decisions.</p>
               </div>
             </div>
           </div>
           <div className="col-12 col-md-4">
             <div className="card h-100 border-0 shadow-sm">
               <div className="card-body">
                 <div className="feature-icon mb-3"><Users size={24} /></div>
                 <h5 className="mb-2">Guest Overview</h5>
                 <p className="text-muted">Simple guest status and profile updates keep data accurate.</p>
               </div>
             </div>
           </div>
         </div>
       </div>
     </section>
   );
 }

 import "../styles/Home.css";
 
 export default function Testimonials() {
   const items = [
     {
       name: "John D.",
       text: "Smooth booking and great rooms. Highly recommend.",
     },
     {
       name: "Sarah S.",
       text: "Clean, comfortable, and easy to manage reservations.",
     },
     {
       name: "Michael T.",
       text: "Fast, reliable, and a pleasure to use.",
     },
   ];
 
   return (
     <section className="section section-muted">
       <div className="container">
         <div className="text-center mb-4">
           <h2 className="section-title">What Guests Say</h2>
           <p className="section-subtitle">Real feedback from happy customers</p>
         </div>
         <div className="row g-4">
           {items.map((t, idx) => (
             <div key={idx} className="col-12 col-md-4">
               <div className="card border-0 shadow-sm h-100">
                 <div className="card-body">
                   <p className="mb-3">“{t.text}”</p>
                   <div className="text-muted">— {t.name}</div>
                 </div>
               </div>
             </div>
           ))}
         </div>
       </div>
     </section>
   );
 }

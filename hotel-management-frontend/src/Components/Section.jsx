import bgImage from "../assets/SectionImage/hotel-image.jpg";
import "../styles/Section.css";

export default function Section() {
  return (
    <>
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container-fluid hero-container">
          <div className="mt-5 mb-5">
            <h1 className="hero-title">Manage Your Hotel</h1>
            <br />
            <h1 className="hero-title-accent">With Excellence</h1>
          </div>
          <div className="container-fluid">
            <p className="hero-text">
              Welcome to our Hotel Management System — a simple and modern
              platform that makes booking and managing rooms easier than ever.
              From checking availability to handling reservations, everything is
              designed to be fast, intuitive....
            </p>
          </div>
          <div className="container-fluid hero-buttons">
            <button className="btn btn-primary btn-lg">Get Started</button>
            <button className="btn btn-outline-light btn-lg">More Details</button>
          </div>
        </div>
        <div>
          <p>"</p>
          <br />
        </div>
      </section>
    </>
  );
}

import "../styles/Home.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container d-flex justify-content-between align-items-center">
        <div>© {new Date().getFullYear()} Hotel Management</div>
      </div>
    </footer>
  );
}

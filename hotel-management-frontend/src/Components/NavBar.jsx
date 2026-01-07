import { FaHotel } from "react-icons/fa";
import { Link, NavLink, Outlet } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { IoBedOutline } from "react-icons/io5";
import { LuCalendarDays } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

export default function NavBar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white fixed-top p-2 shadow-sm navbar-light border-bottom">
        <div className="container align-items-center">
          <Link
            to="/"
            className="navbar-brand d-flex align-items-center text-dark"
          >
            <span className="me-2 fs-3 m-1">
              <FaHotel />
            </span>
            <span className="mt-1" style={{ fontFamily: "fantasy" }}>
              Hotel Management
            </span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mainOffcanvas"
            aria-controls="mainOffcanvas"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav ms-auto d-flex gap-2">
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `nav-link d-flex align-items-center gap-2 ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <RxDashboard />
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                  id="roomsDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <IoBedOutline /> Rooms
                </a>
                <ul className="dropdown-menu" aria-labelledby="roomsDropdown">
                  <li>
                    <NavLink to="/rooms" className="dropdown-item">
                      All Rooms
                    </NavLink>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                  id="accountDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <CgProfile /> Account
                </a>
                <ul className="dropdown-menu" aria-labelledby="accountDropdown">
                  <li>
                    <NavLink to="/profile" className="dropdown-item">
                      Profile
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/login" className="dropdown-item">
                      Login
                    </NavLink>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="mainOffcanvas"
          aria-labelledby="mainOffcanvasLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="mainOffcanvasLabel">
              Menu
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
        </div>
      </nav>
      <div className="container-fluid mt-5 pt-5">
        <Outlet />
      </div>
    </>
  );
}


import React from 'react';
import image from '../assets/react.svg';
import { Link } from 'react-router-dom';

export default function Navigation({ dashboardPath }) {

  console.log("Dashboard path received:", dashboardPath);

  return (
    <nav className="navbar navbar-expand navbar-dark bg-danger px-3">

      <div className="container-fluid d-flex flex-row flex-nowrap align-items-center">

        <Link
          className="navbar-brand d-flex align-items-center gap-2 mb-0"
          to={dashboardPath}
        >
          <img src={image} alt="Logo" width="40" height="40" />
          Education Survey
        </Link>

        <ul className="navbar-nav ms-auto d-flex flex-row flex-nowrap gap-2">

          <li className="nav-item">
            <Link className="nav-link px-3 text-white" to="/add-student-details" state={{ dashboardPath: dashboardPath }}>
              Add
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-3 text-white" to="/edit-student-details" state={{ dashboardPath: dashboardPath }}>
              Edit
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-3 text-white" to="/delete-student-details" state={{ dashboardPath: dashboardPath }}>
              Delete
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-3 text-white" to="/view-student-details" state={{ dashboardPath: dashboardPath }}>
              View
            </Link>
          </li>

        </ul>

      </div>
    </nav>
  );
}
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../Css/admin.css";
import Error from "./Error";
import ApiServices from "../services/ApiServices";

let Reception = () => {
  let navigate = useNavigate();
  let [url, setUrl] = useState("/receptionhome");
  let location = useLocation();
  let data = location.state?.userdata || [];

  const [sidebarOpen, setSidebarOpen] = useState(false);

  let setForm = (e) => {
    setUrl("/receptionhome");
    setSidebarOpen(!sidebarOpen);
  };

  let setrole = (e) => {
    setSidebarOpen(!sidebarOpen);
    if (e == "nurse") {
      setUrl(`/addNurse?id=${data.aid}&redirect=/showdata`);
    }
    else if (e == "room") {
      setUrl(`/addRoom?id=${data.aid}&redirect=/showdata`);
    }
    else if(e=='patients')
    {
      setUrl(`/addPatients?id=${data.aid}&redirect=/showPatients`);
    }
  };

  let getData = (e) => {
    setSidebarOpen(!sidebarOpen);
    let aid = [data.aid, e];
    if (e == "nurse") {
      setUrl(`/showdata?id=${aid}&redirect=/showdata`);
    } else if (e == "room") {
      setUrl(`/showRoom?id=${data.aid}&redirect=/showRoom`);
    }
   
  };

  let logoutlogin = () => {
    ApiServices.logoutlogin()
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  if (data.length === 0) {
    return <Error />;
  } else {
    return (
      <div className="admin">
        {/* Sidebar Toggle Button (Mobile Only) */}
        <button
          className="btn-toggle d-md-none"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>

        {/* Mobile Bar */}
        <div className="mobile-bar d-md-none">
          <span>
            <i className="fas fa-hospital me-2"></i>RS Healthcare
          </span>
        </div>

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-custom px-3">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              RS Healthcare
            </a>
            <div className="collapse navbar-collapse" id="navbarContent">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <span className="nav-link">
                    <i className="fas fa-user-shield"></i> Welcome, Rceception
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main layout */}
        <div className="main-content">
          {/* Sidebar */}
          <div className="slidebar">
            <div className={`sidebar ${sidebarOpen ? "show" : ""}`}>
              <h4>
                <i className="fas fa-hospital"></i> Reception Panel
              </h4>
              {data.image && (
                <img
                  src={`http://localhost:2000/public${data.image}`}
                  alt="Doctor"
                />
              )}

              <div className="admin-name">{data.name}</div>

              <ul className="nav flex-column">
                <li className="nav-item">
                  <button
                    className="nav-link"
                    value="admin"
                    onClick={(e) => setForm(e.target.value)}
                  >
                    <i className="fas fa-tachometer-alt"></i> Dashboard
                  </button>
                </li>

                {/* Doctors */}
                <input type="checkbox" id="doctors-toggle" hidden />
                <label className="nav-link" htmlFor="doctors-toggle">
                  <i className="fas fa-user-md"></i> Nurse
                </label>
                <div className="submenu">
                  <button
                    className="nav-link"
                    value="nurse"
                    onClick={(e) => setrole(e.target.value)}
                  >
                    ➕ Add Nurse
                  </button>
                  <button
                    className="nav-link"
                    value="nurse"
                    onClick={(e) => getData(e.target.value)}
                  >
                    📋 Show Nurse
                  </button>
                </div>

                {/* Receptionists */}
                <input type="checkbox" id="receptionists-toggle" hidden />
                <label className="nav-link" htmlFor="receptionists-toggle">
                  🛏️ Rooms
                </label>
                <div className="submenu">
                  <button
                    className="nav-link"
                    value="room"
                    onClick={(e) => setrole(e.target.value)}
                  >
                    ➕ Add Room
                  </button>
                  <button
                    className="nav-link"
                    value="room"
                    onClick={(e) => getData(e.target.value)}
                  >
                    📋 Show Room
                  </button>
                </div>

                {/* Patients */}
                <input type="checkbox" id="Patients-toggle" hidden />
                <label className="nav-link" htmlFor="Patients-toggle">
                  👨‍👩‍👧 Patients
                </label>
                <div className="submenu">
                  <button
                    className="nav-link"
                    value="patients"
                    onClick={(e) => setrole(e.target.value)}
                  >
                    ➕ Add Patients
                  </button>
                  <Link to={`/showpatient?id=${data.aid}`}
                    className="nav-link"
                    value="patients"
                    
                  >
                    📋 Show Patients
                  </Link>
                </div>

                {/* Logout */}
                <li className="nav-item">
                  <button className="nav-link" onClick={logoutlogin}>
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Content with iframe */}
          <div className="content">
            <div className="iframe-container">
              <iframe src={url} title="Admin Home"></iframe>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default Reception;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUserMd, FaHospitalUser, FaCalendarCheck } from "react-icons/fa";
import '../Home/dashBoard.css'

export default function Dashboard() {
  const [data, setData] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:8282/api/dashboard/summary", {
        withCredentials: true,
      })
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="dashboard-container">

  {/* Navbar */}
  {/* <div className="dashboard-navbar">
    <h1>🌿 Rural Health</h1>
    <div>
      <a href="#">Home</a>
      <a href="#">Services</a>
      <a href="#">Dashboard</a>
    </div>
    <div>Hi, User</div>
  </div> */}

  {/* Hero */}
  {/* <div className="dashboard-hero">
    <h2>Healthcare Dashboard</h2>
    <p>Monitor patients, doctors and appointments in real-time</p>
  </div> */}

  {/* Stats */}
  <div className="stats-container">

    <div className="stat-card">
      <FaHospitalUser size={40} className="icon-green" />
      <div>
        <h3>{data.totalPatients}</h3>
        <p>Patients</p>
      </div>
    </div>

    <div className="stat-card">
      <FaUserMd size={40} className="icon-blue" />
      <div>
        <h3>{data.totalDoctors}</h3>
        <p>Doctors</p>
      </div>
    </div>

    <div className="stat-card">
      <FaCalendarCheck size={40} className="icon-purple" />
      <div>
        <h3>{data.totalAppointments}</h3>
        <p>Appointments</p>
      </div>
    </div>

  </div>

  {/* Actions */}
  <div className="actions">
    <h2>Quick Actions</h2>
    <button className="primary-btn">Book Appointment</button>
    <button className="secondary-btn">Add Patient</button>
  </div>

</div>
  );
}

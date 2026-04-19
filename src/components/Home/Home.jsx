import React from 'react'
import { FaHospital, FaNotesMedical, FaPhoneAlt, FaUserMd } from 'react-icons/fa'
import '../Home/RuralHealthHome.css'
import Carausal from './Carausal'
import Dashboard from './DashBoard'
import logo from '../Home/img/logo1.svg';
import { Link } from 'react-router'
import Header from '../Header'
export default function Home() {
  return (
    
    <div className="home-container">



      {/* HEADER */}
      {/* <header className="navbar">
        <div className="logo"><img src={logo} alt="Rural Health" className="logo-img" />Rural Health</div>
        <nav>
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Health Info</a>
          <a href="#">Emergency</a>
        </nav>
        <div className="profile"> <Link className="nav-link" to="/login">Login</Link></div>
      </header> */}
            <Header/>

      {/* HERO SECTION */}
      <Carausal></Carausal>
      <section className="hero">
        <div className="hero-text">
          <h1>Quality Healthcare Closer to Home</h1>
          <p>
            Connecting rural families with doctors, medicines, and health awareness.
          </p>
          <p>Monitor patients, doctors and appointments in real-time</p>
        </div>

        {/* <div className="hero-image">
          <img
            src={doctor}
            alt="doctor"
          />
        </div> */}
      </section>
            <Dashboard></Dashboard>

      {/* SERVICES */}
      <section className="services">
        <div className="card">
          <FaUserMd size={30} />
          <h3>Video Consultation</h3>
          <p>Talk to doctors online</p>
        </div>

        <div className="card">
          <FaHospital size={30} />
          <h3>Health Centers</h3>
          <p>Find nearby clinics</p>
        </div>

        <div className="card">
          <FaNotesMedical size={30} />
          <h3>Medical Records</h3>
          <p>Manage health data</p>
        </div>

        <div className="card">
          <FaPhoneAlt size={30} />
          <h3>Emergency</h3>
          <p>24/7 support</p>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="info">
        <div>
          <h2>Small Steps Today, Healthier Tomorrow</h2>
          <p>Stay active, eat healthy and get regular checkups.</p>
        </div>

        {/* <div className="emergency-box">
          <h3>Need Immediate Help?</h3>
          <p className="helpline">Call: 104</p>
        </div> */}
      </section>

    </div>
  )
}


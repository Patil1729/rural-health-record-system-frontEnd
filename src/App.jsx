import React from 'react'
import Header from './components/Header'
import  { BrowserRouter,Route, Routes } from 'react-router'
import Footer from './components/Footer'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import Login from './components/SignIn/login'
import Register from './components/SignIn/Register'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from './components/Home/Home'
import Dashboard from './components/Home/DashBoard';

export default function App() {
  return (

   <BrowserRouter>
   <div className="container">

    <ToastContainer position="bottom-center" autoClose={3000} theme="colored" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer/>
   </div>
   
   </BrowserRouter>
  )
}


import { useEffect, useState } from "react";
import { getCurrentUser } from "../components/SignIn/authService";
import logo from "../components/Home/img/logo1.svg"; // adjust path
import { Link, useNavigate } from "react-router";
import '../components/Home/RuralHealthHome.css'
import { toast } from "react-toastify";
import { logoutUser } from "../components/SignIn/authService";

export default function Header() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
        setUsername(res.data);
        console.log("Current User",res.data);

        
      } catch (err) {
        setUsername(""); // not logged in
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
    const res=  await logoutUser(); // 🔥 backend call
      setUsername("");
           console.log("Current User after logout : ",res.data);
      toast.success(res.data.message);

      navigate("/");
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="navbar d-flex justify-content-between align-items-center px-4 py-2 bg-black shadow-sm">
      
      {/* Logo */}
      <div
        className="logo d-flex align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <img src={logo} alt="Rural Health" className="logo-img me-2" style={{ height: "40px" }} />
        <span className="fw-bold">Rural Health</span>
      </div>

      {/* Navigation */}
      <nav className="d-flex gap-4">
        <Link className="text-white text-decoration-none" to="/">Home</Link>
        <Link className="text-white text-decoration-none" to="/services">Services</Link>
        <Link className="text-white text-decoration-none" to="/health">Health Info</Link>
        <Link className="text-white text-decoration-none" to="/emergency">Emergency</Link>
      </nav>

      {/* Profile Section */}
      <div className="profile">
        {username ? (
          <>
            <span className="me-3 text-white text-decoration-none">👤Hi, {username}</span>
            <button className="btn btn-light btn-sm" onClick={handleLogout}>
              Logout
            </button>
           
          </>
        ) : (
          <Link className="btn btn-light btn-sm" to="/login">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
import { useState } from "react";
import { loginUser } from "../SignIn/authService";
import { useNavigate } from "react-router";
import logo from '../Home/img/logo1.svg';
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(form);
      toast.success("Login successful 🎉");
      navigate("/");
    } catch (err) {
      toast.error("Invalid credentials ❌");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "380px", borderRadius: "15px" }}>
        
        <h3 className="text-center mb-4 logo"><img src={logo} alt="Rural Health" className="logo-img" />Sign In Here</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
              <input
                type="text"
                name="username"
                className="form-control"
                placeholder="Username"
                autoComplete="username"
                onChange={handleChange}
                required
              />
          </div>

          <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  autoComplete="current-password"
                  onChange={handleChange}
                  required
                />
          </div>

          <button className="btn btn-primary w-100 mb-3">
            Login
          </button>
        </form>

        <p className="text-center">
          New user?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}
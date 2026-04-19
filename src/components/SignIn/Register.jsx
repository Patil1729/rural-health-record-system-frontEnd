import { useState } from "react";
import { registerUser } from "../SignIn/authService";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";


export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: []
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    setForm({ ...form, role: [e.target.value] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
       toast.success("Registration successful 🎉");
      
      navigate("/login");
    } catch (err) {
      toast.error("Registration failed");
      
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "15px" }}>
        
        <h3 className="text-center mb-4">Create Account </h3>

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
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                autoComplete="email"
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
                  autoComplete="new-password"
                  onChange={handleChange}
                  required
                />
          </div>

          <div className="mb-3">
            <select
              className="form-select"
              onChange={handleRoleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="patient">Patient</option>
            </select>
          </div>

          <button className="btn btn-success w-100 mb-3">
            Register
          </button>
        </form>

        <p className="text-center">
          Already have an account?{" "}
          <span
            className="text-success"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
import { useState } from "react";
import { registerUser } from "../services/adminService";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"





const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();



  const { auth } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await registerUser(formData, auth.access);
    toast.success("User registered successfully! Please fill in the details.");
    
    if (formData.role === "DOCTOR") {
      navigate(`/admin/doctors/${response.data.doctor_id}`);
    } else if (formData.role === "RECEPTIONIST") {
      navigate(`/admin/receptionists/${response.data.receptionist_id}`);
    } else if (formData.role === "PATIENT") {
      navigate(`/admin/patients/${response.data.patient_id}`);
    }
    setFormData({
      email: "",
      password: "",
      role: "",
    });
  } catch (err) {
    console.error(err);
    toast.error("Registration failed");
    if (err.response) {
      console.error("STATUS:", err.response.status);
      console.error("BACKEND RESPONSE:", err.response.data);
      toast.error(JSON.stringify(err.response.data));
    } else {
      console.error("NO RESPONSE ERROR:", err);
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register New User</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium mb-1">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select role</option>
            <option value="DOCTOR">Doctor</option>
            <option value="RECEPTIONIST">Receptionist</option>
            <option value="PATIENT">Patient</option>
          </select>
        </div>

        {/* Submit */}
        {/* <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register User
        </button>
         */}

         <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 rounded text-white 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
        {loading ? "Registering..." : "Register User"}
        </button>
      </form>
    </div>
  );
};

export default Register;

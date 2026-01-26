import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Menu,
  LogOut,
  CalendarCheck,
  ClipboardList,
  User,
  CircleUser,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const PatientLayout = () => {
  const [open, setOpen] = useState(true);
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="w-screen h-screen flex overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          open ? "w-64" : "w-16"
        } bg-blue-900 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          {open && <h1 className="text-lg font-semibold">Patient Panel</h1>}
          <button onClick={() => setOpen(!open)}>
            <Menu size={22} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          <NavLink
            to="/patient/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-800 ${
                isActive ? "bg-blue-800" : ""
              }`
            }
          >
            <User size={20} />
            {open && <span>Dashboard</span>}
          </NavLink>

          <NavLink
            to="profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-800 ${
                isActive ? "bg-blue-800" : ""
              }`
            }
          >
            <CircleUser size={20} />
            {open && <span>My Profile</span>}
          </NavLink>

          

          <NavLink
            to="/patient/appointments"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-800 ${
                isActive ? "bg-blue-800" : ""
              }`
            }
          >
            <CalendarCheck size={20} />
            {open && <span>My Appointments</span>}
          </NavLink>

          <NavLink
            to="/patient/prescriptions"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-800 ${
                isActive ? "bg-blue-800" : ""
              }`
            }
          >
            <ClipboardList size={20} />
            {open && <span>My Prescriptions</span>}
          </NavLink>
        </nav>

       
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Welcome, {auth?.name || auth?.email}
          </h2>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
        >
            <LogOut size={18} />
            Logout
        </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PatientLayout;

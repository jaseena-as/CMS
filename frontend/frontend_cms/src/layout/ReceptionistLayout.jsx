import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Menu,
  LogOut,
  CalendarCheck,
  Users,
  User,
  Stethoscope,
  Pill,
  TestTube,
  FileText,
} from "lucide-react";
import {FiUserPlus} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const ReceptionistLayout = () => {
  const [open, setOpen] = useState(true);
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const hideRegisterButton = location.pathname === "/receptionist/register";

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
        <div className="flex items-center justify-between p-4 border-b border-teal-700">
          {open && (
            <h1 className="text-lg font-semibold">Reception Panel</h1>
          )}
          <button onClick={() => setOpen(!open)}>
            <Menu size={22} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          <NavLink
            to="/receptionist/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <FileText size={20} />
            {open && <span>Dashboard</span>}
          </NavLink>

          <NavLink
            to="/receptionist/appointments"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <CalendarCheck size={20} />
            {open && <span>Appointments</span>}
          </NavLink>

          <NavLink
            to="/receptionist/billing"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <FileText size={20} />
            {open && <span>Billing</span>}
          </NavLink>

          <NavLink
            to="/receptionist/doctor-schedules"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <Stethoscope size={20} />
            {open && <span>Doctor Schedules</span>}
          </NavLink>

          <NavLink
            to="/receptionist/patients"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <Users size={20} />
            {open && <span>Patients</span>}
          </NavLink>

          <NavLink
            to="/receptionist/medicines"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <Pill size={20} />
            {open && <span>Medicines</span>}
          </NavLink>

          <NavLink
            to="/receptionist/tests"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <TestTube size={20} />
            {open && <span>Medical Tests</span>}
          </NavLink>

          <NavLink
            to="/receptionist/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md hover:bg-teal-800 ${
                isActive ? "bg-teal-800" : ""
              }`
            }
          >
            <User size={20} />
            {open && <span>My Profile</span>}
          </NavLink>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-teal-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-md hover:bg-red-600 transition"
          >
            <LogOut size={20} />
            {open && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Welcome, {auth?.name || auth?.email}
          </h2>

          <div className="flex items-center gap-4">
          {!hideRegisterButton && (
            <button
              onClick={() => navigate("/receptionist/register")}
              className="flex items-center ml-10 gap-2 text-sm bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700"
            >
              <FiUserPlus />
              Register Patients
            </button>
          )}

           <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
        >
            <LogOut size={18} />
            Logout
        </button>
        </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ReceptionistLayout;

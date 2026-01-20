import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";

const DoctorLayout = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  // Sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="w-screen h-screen flex overflow-hidden bg-gray-100">
      
      {/* Sidebar */}
      <aside
        className={`bg-blue-900 text-white transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-16"
        } flex flex-col`}
      >
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          {sidebarOpen && <span className="text-xl font-bold">Doctor Panel</span>}
          <button
            className="text-white focus:outline-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? "«" : "»"}
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-2">
          <NavLink
            to="dashboard"
            className={({ isActive }) =>
              isActive ? "block bg-blue-700 p-2 rounded" : "block p-2"
            }
          >
            {sidebarOpen ? "Dashboard" : "D"}
          </NavLink>
          <NavLink
            to="profile"
            className={({ isActive }) =>
              isActive ? "block bg-blue-700 p-2 rounded" : "block p-2"
            }
          >
            {sidebarOpen ? "My Profile" : "P"}
          </NavLink>
          <NavLink
            to="consultations"
            className={({ isActive }) =>
              isActive ? "block bg-blue-700 p-2 rounded" : "block p-2"
            }
          >
            {sidebarOpen ? "Consultations" : "C"}
          </NavLink>
          <NavLink
            to="appointments"
            className={({ isActive }) =>
              isActive ? "block bg-blue-700 p-2 rounded" : "block p-2"
            }
          >
            {sidebarOpen ? "Appointments" : "A"}
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center p-4 bg-white border-b">
          <div>
            <p className="text-sm text-gray-500">Logged in as</p>
            <p className="font-medium">{auth?.name || auth?.email}</p>
          </div>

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

export default DoctorLayout;

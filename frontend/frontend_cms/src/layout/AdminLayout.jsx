// import { useState } from "react";
// import { Link, Outlet, useNavigate } from "react-router-dom";
// import {
//   FiUsers,
//   FiCalendar,
//   FiClipboard,
//   FiFileText,
//   FiDollarSign,
//   FiMenu,
//   FiLogOut,
// } from "react-icons/fi";
// import { useAuth } from "../context/AuthContext";

// const AdminLayout = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const { logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/", { replace: true });
//   };

//   return (
//     <div className="w-screen h-screen flex overflow-hidden bg-gray-100">
//       {/* SIDEBAR */}
//       <aside
//         className={`bg-blue-900 text-white transition-all duration-300 flex-shrink-0
//           ${collapsed ? "w-20" : "w-64"}`}
//       >
//         {/* Sidebar Header */}
//         <div className="h-14 flex items-center justify-between px-4 border-b border-blue-800">
//           {!collapsed && <span className="font-bold">Admin Panel</span>}
//           <button onClick={() => setCollapsed(!collapsed)}>
//             <FiMenu />
//           </button>
//         </div>

//         {/* Menu */}
//         <nav className="mt-4 space-y-1 text-sm">
//           <SidebarLink to="/admin/dashboard" icon={<FiClipboard />} label="Dashboard" collapsed={collapsed} />
//           <SidebarLink to="/admin/users" icon={<FiUsers />} label="Users" collapsed={collapsed} />
//           <SidebarLink to="/admin/patients" icon={<FiUsers />} label="Patients" collapsed={collapsed} />
//           <SidebarLink to="/admin/appointments" icon={<FiCalendar />} label="Appointments" collapsed={collapsed} />
//           <SidebarLink to="/admin/consultations" icon={<FiFileText />} label="Consultations" collapsed={collapsed} />
//           <SidebarLink to="/admin/billing" icon={<FiDollarSign />} label="Billing" collapsed={collapsed} />
//         </nav>
//       </aside>

//       {/* MAIN AREA */}
//       <div className="flex-1 min-w-0 flex flex-col">
//         {/* HEADER */}
//         <header className="h-14 bg-white border-b px-6 flex items-center justify-between">
//           <h1 className="font-semibold text-gray-800">Admin Dashboard</h1>

//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 text-sm text-red-600 hover:underline"
//           >
//             <FiLogOut />
//             Logout
//           </button>
//         </header>

//         {/* PAGE CONTENT */}
//         <main className="flex-1 overflow-y-auto p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

// /* Sidebar Link Component */
// const SidebarLink = ({ to, icon, label, collapsed }) => (
//   <Link
//     to={to}
//     className="flex items-center gap-3 px-4 py-2 hover:bg-blue-800"
//   >
//     <span className="text-lg">{icon}</span>
//     {!collapsed && <span>{label}</span>}
//   </Link>
// );


import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import {
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiFileText,
  FiDollarSign,
  FiMenu,
  FiLogOut,
  FiUserPlus,
  FiPackage,
  FiActivity,
  FiLayers,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import {useLocation} from "react-router-dom"

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const hideRegisterButton = location.pathname === "/admin/register";


  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="w-screen h-screen flex overflow-hidden bg-gray-100">
      {/* SIDEBAR */}
      <aside
        className={`bg-blue-900 text-white transition-all duration-300 flex-shrink-0
          ${collapsed ? "w-20" : "w-64"}`}
      >
        {/* Sidebar Header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-blue-800">
          {!collapsed && <span className="font-bold">Admin Panel</span>}
          <button onClick={() => setCollapsed(!collapsed)}>
            <FiMenu />
          </button>
        </div>

        {/* MENU */}
        <nav className="mt-4 space-y-1 text-sm">
          <SidebarLink to="/admin/dashboard" icon={<FiClipboard />} label="Dashboard" collapsed={collapsed} />

          <SidebarLink to="/admin/users" icon={<FiUsers />} label="All Users" collapsed={collapsed} />
          <SidebarLink to="/admin/doctors" icon={<FiUsers />} label="Doctors" collapsed={collapsed} />
          <SidebarLink to="/admin/receptionists" icon={<FiUsers />} label="Receptionists" collapsed={collapsed} />
          <SidebarLink to="/admin/patients" icon={<FiUsers />} label="Patients" collapsed={collapsed} />

          <SidebarLink to="/admin/departments" icon={<FiLayers />} label="Departments" collapsed={collapsed} />

          <SidebarLink to="/admin/appointments" icon={<FiCalendar />} label="Appointments" collapsed={collapsed} />
          <SidebarLink to="/admin/billing" icon={<FiDollarSign />} label="Billing" collapsed={collapsed} />

          <SidebarLink to="/admin/medicines" icon={<FiPackage />} label="Medicines" collapsed={collapsed} />
          <SidebarLink to="/admin/tests" icon={<FiActivity />} label="Medical Tests" collapsed={collapsed} />
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* HEADER */}
        <header className="h-14 bg-white border-b px-6 flex items-center justify-between">
          <h1 className="font-semibold text-gray-800">Admin Dashboard</h1>

          {/* HEADER ACTIONS */}
          <div className="flex items-center gap-4">
            {!hideRegisterButton && (
              <button
                onClick={() => navigate("/admin/register")}
                className="flex items-center gap-2 text-sm bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700"
              >
                <FiUserPlus />
                Register User
              </button>
            )}


            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-600 hover:underline"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

/* Sidebar Link Component */
const SidebarLink = ({ to, icon, label, collapsed }) => (
  <Link
    to={to}
    className="flex items-center gap-3 px-4 py-2 hover:bg-blue-800"
  >
    <span className="text-lg">{icon}</span>
    {!collapsed && <span>{label}</span>}
  </Link>
);
          
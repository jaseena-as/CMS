import {createBrowserRouter} from "react-router-dom"
import MainLayout from "../layout/MainLayout";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import AdminDashboard from "../pages/AdminDashboard";
import ForgotPassword from "../pages/ForgotPassword";
import DoctorDashboard from "../pages/DoctorDashboard";
import PatientDashboard from "../pages/PatientDashboard";
import ReceptionistDashboard from "../pages/ReceptionistDashboard";
import AdminLayout from "../layout/AdminLayout";
import AllUsers from "../pages/admin/AllUsers";
import Doctors from "../pages/admin/Doctors";
import Receptionists from "../pages/admin/Receptionists";
import Patients from "../pages/admin/Patients";
import Appointments from "../pages/admin/Appointments";
import Billing from "../pages/admin/Billing";
import Medicines from "../pages/admin/Medicines";
import MedicalTests from "../pages/admin/MedicalTests";
import Register from "../pages/Register";


const router = createBrowserRouter([
    {
        path: "/", element:<AuthLayout/>,
        children:[
        {
        index: true,
        element: <Login/>
        },{
            path:"/forgot-password",
            element: <ForgotPassword/>
        },
        {
        path: "/admin",
        element: <AdminLayout />,
        children: [
        {
            path: "dashboard", // 👈 default page at /admin
            element: <AdminDashboard />,

        },
        {
        path: "dashboard", // 👉 /admin/dashboard
        element: <AdminDashboard />,
      },
      {
        path: "users",
        element: <AllUsers />,
      },
      {
        path: "doctors",
        element: <Doctors />,
      },
      {
        path: "receptionists",
        element: <Receptionists />,
      },
      {
        path: "patients",
        element: <Patients />,
      },{
        path: "appointments",
        element: <Appointments />,
      },
      {
        path: "billing",
        element: <Billing />,
      },
      {
        path: "medicines",
        element: <Medicines />,
      },
      {
        path: "tests",
        element: <MedicalTests />,
      },
      {
        path: "register", // 👉 Register User page
        element: <Register />,
      },
        ]},
    ]},
    
    {
        path: "/doctor/dashboard" , element:<DoctorDashboard/>,
    
    },
    {
        path: "/receptionist/dashboard" , element:<ReceptionistDashboard/>,
    
    },
    {
        path: "/patient/dashboard" , element:<PatientDashboard/>,
    
    }

])

export default router;
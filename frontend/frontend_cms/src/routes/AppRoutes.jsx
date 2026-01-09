import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";

import AdminLayout from "../layout/AdminLayout";
import AdminDashboard from "../pages/AdminDashboard";
import AllUsers from "../pages/admin/AllUsers";
import Doctors from "../pages/admin/Doctors";
import Receptionists from "../pages/admin/Receptionists";
import Patients from "../pages/admin/Patients";
import Appointments from "../pages/admin/Appointments";
import Billing from "../pages/admin/Billing";
import Medicines from "../pages/admin/Medicines";
import MedicalTests from "../pages/admin/MedicalTests";
import Register from "../pages/Register";
import DoctorDetails from "../pages/admin/DoctorDetails";
import Departments from "../pages/admin/Departments";
import PatientDetails from "../pages/admin/PatientDetails";
import ReceptionistsDetails from "../pages/admin/ReceptionistsDetails";
import MedicineDetails from "../pages/admin/MedicineDetails";

import DoctorLayout from "../layout/DoctorLayout";
import DoctorDashboard from "../pages/DoctorDashboard";
import DoctorProfile from "../pages/doctor/DoctorProfile";
import Consultations from "../pages/doctor/Consultations";
import AppointmentsDoctor from "../pages/doctor/Appointments";

import PatientDashboard from "../pages/PatientDashboard";
import PatientLayout from "../layout/PatientLayout";

import ReceptionistLayout from "../layout/ReceptionistLayout";
import ReceptionistDashboard from "../pages/ReceptionistDashboard";



const router = createBrowserRouter([
  {
    path: "/", element: <AuthLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },

      // ADMIN
      { path: "admin", element: <AdminLayout />,
        children: [
          { path: "dashboard", element: <AdminDashboard /> },
          { path: "users", element: <AllUsers /> },
          { path: "doctors", element: <Doctors /> },
          { path: "doctors/:id", element: <DoctorDetails />,},
          { path: "receptionists", element: <Receptionists /> },
          { path: "receptionists/:id", element: <ReceptionistsDetails /> },
          { path: "patients", element: <Patients /> },
          { path: "patients/:id", element: <PatientDetails /> },
          { path: "appointments", element: <Appointments /> },
          { path: "billing", element: <Billing /> },
          { path: "medicines", element: <Medicines /> },
          { path: "medicines/:id", element: <MedicineDetails /> },
          { path: "tests", element: <MedicalTests /> },
          { path: "register", element: <Register /> },
          { path: "departments", element: <Departments /> },
        ]
      },

      // DOCTOR
      { path: "doctor", element: <DoctorLayout />,
        children: [
          { path: "dashboard", element: <DoctorDashboard /> },
          { path: "profile", element: <DoctorProfile /> },
          { path: "consultations", element: <Consultations /> },
          { path: "appointments", element: <AppointmentsDoctor /> },
        ]
      },

      { path: "patient", element: <PatientLayout />,
        children: [
          { path: "dashboard", element: <DoctorDashboard /> },
          { path: "profile", element: <DoctorProfile /> },
          { path: "consultations", element: <Consultations /> },
          { path: "appointments", element: <Appointments /> },
        ]
      },

      { path: "receptionist", element: <ReceptionistLayout />,
        children: [
          { path: "dashboard", element: <DoctorDashboard /> },
          { path: "profile", element: <DoctorProfile /> },
          { path: "consultations", element: <Consultations /> },
          { path: "appointments", element: <Appointments /> },
        ]
      },

      
    ]
  }
]);

export default router;

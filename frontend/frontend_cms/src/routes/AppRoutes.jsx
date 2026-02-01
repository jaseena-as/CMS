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
import MyProfile from "../pages/MyProfile";
import DoctorConsultations from "../pages/doctor/DoctorConsultations";
import DoctorAppointments from "../pages/doctor/DoctorAppointments";
import ConsultationPage from "../pages/doctor/ConsultationPage";
import DoctorPrescription from "../pages/doctor/DoctorPrescription";
import DoctorBilling from "../pages/doctor/DoctorBilling";
import ConsultationDetails from "../pages/doctor/ConsultationDetails";
import DoctorPrescriptionPage from "../pages/doctor/DoctorPrescriptionPage";



import PatientDashboard from "../pages/PatientDashboard";
import PatientLayout from "../layout/PatientLayout";
import PatientPrescription from "../pages/patient/PatientPrescription";
import PatientAppointments from "../pages/patient/PatientAppointments";

import ReceptionistLayout from "../layout/ReceptionistLayout";
import ReceptionistDashboard from "../pages/ReceptionistDashboard";
import AppointmentForm from "../pages/receptionist/AppointmentForm";
import ReceptionistAppointments from "../pages/receptionist/ReceptionistAppointments";
import DoctorAvailability from "../pages/receptionist/DoctorAvailability";
import ReceptionistPatients from "../pages/receptionist/ReceptionistPatients";
import ReceptionistPatientDetails from "../pages/receptionist/ReceptionistPatientDetails";
import RegisterPatient from "../pages/receptionist/RegisterPatient";
import ReceptionistBilling from "../pages/receptionist/ReceptionistBilling";
import RecepMedicineDetails from "../pages/receptionist/RecepMedicineDetails";
import RecepMedicines from "../pages/receptionist/RecepMedicines";

import ProtectedRoute from "./ProtectedRoute";



const router = createBrowserRouter([
  {
    path: "/", element: <AuthLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },

      // ADMIN
      // { path: "admin", element: <AdminLayout />,
      //   children: [
      //     { path: "dashboard", element: <AdminDashboard /> },
      //     { path: "users", element: <AllUsers /> },
      //     { path: "doctors", element: <Doctors /> },
      //     { path: "doctors/:id", element: <DoctorDetails />,},
      //     { path: "receptionists", element: <Receptionists /> },
      //     { path: "receptionists/:id", element: <ReceptionistsDetails /> },
      //     { path: "patients", element: <Patients /> },
      //     { path: "patients/:id", element: <PatientDetails /> },
      //     { path: "appointments", element: <Appointments /> },
      //     { path: "billing", element: <Billing /> },
      //     { path: "medicines", element: <Medicines /> },
      //     { path: "medicines/:id", element: <MedicineDetails /> },
      //     { path: "tests", element: <MedicalTests /> },
      //     { path: "register", element: <Register /> },
      //     { path: "departments", element: <Departments /> },
      //   ]
      // },

      {
  element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
  children: [
    {
      path: "admin",
      element: <AdminLayout />,
      children: [
        { path: "dashboard", element: <AdminDashboard /> },
        { path: "users", element: <AllUsers /> },
        { path: "doctors", element: <Doctors /> },
        { path: "doctors/:id", element: <DoctorDetails /> },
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
      ],
    },
  ],
},


      // // DOCTOR
      // {
      // path: "doctor",
      // element: <DoctorLayout />,
      // children: [
      //   { path: "dashboard", element: <DoctorDashboard /> },
      //   { path: "profile", element: <MyProfile /> },

      //   // Appointments
      //   { path: "appointments", element: <DoctorAppointments /> },
      //   { path: "appointments/:appointmentId/consultation", element: <ConsultationPage />,},

      //   // Consultations list (already consulted)
      //   { path: "consultations", element: <DoctorConsultations /> },

      //   // Prescription
      //   { path: "consultations/:consultationId/prescription", element: <DoctorPrescription />,},

      //   // Billing
      //   { path: "billing/:consultationId", element: <DoctorBilling />,},

      //   { path: "consultation/:consultationId", element: <ConsultationDetails />,},
      //   ],
      // },

      {
  element: <ProtectedRoute allowedRoles={["DOCTOR"]} />,
  children: [
    {
      path: "doctor",
      element: <DoctorLayout />,
      children: [
        { path: "dashboard", element: <DoctorDashboard /> },
        { path: "profile", element: <MyProfile /> },
        { path: "appointments", element: <DoctorAppointments /> },
        { path: "appointments/:appointmentId/consultation", element: <ConsultationPage /> },
        { path: "consultations", element: <DoctorConsultations /> },
        { path: "consultations/:consultationId/prescription", element: <DoctorPrescription /> },
        { path: "billing/:consultationId", element: <DoctorBilling /> },
        { path: "consultation/:appointmentId", element: <ConsultationDetails /> },
        { path: "/doctor/prescription/:consultationId", element: <DoctorPrescriptionPage /> },
      ]
      }
      ],
    },
  



      
      // { path: "patient", element: <PatientLayout />,
      //   children: [
      //     { path: "dashboard", element: <PatientDashboard /> },
      //     { path: "profile", element: <MyProfile /> },
      //     { path: "prescriptions", element: <PatientPrescription /> },
      //     { path: "appointments", element: <PatientAppointments /> },
      //   ]
      // },


      {
  element: <ProtectedRoute allowedRoles={["PATIENT"]} />,
  children: [
    {
      path: "patient",
      element: <PatientLayout />,
      children: [
        { path: "dashboard", element: <PatientDashboard /> },
        { path: "profile", element: <MyProfile /> },
        { path: "prescriptions", element: <PatientPrescription /> },
        { path: "appointments", element: <PatientAppointments /> },
      ],
    },
  ],
},


      // 
      {
  element: <ProtectedRoute allowedRoles={["RECEPTIONIST"]} />,
  children: [
    {
      path: "receptionist",
      element: <ReceptionistLayout />,
      children: [
        { path: "dashboard", element: <ReceptionistDashboard /> },
        { path: "profile", element: <MyProfile /> },
        { path: "appointments", element: <ReceptionistAppointments /> },
        { path: "appointments/:id/edit", element: <AppointmentForm /> },
        { path: "doctor-schedules", element: <DoctorAvailability /> },
        { path: "patients", element: <ReceptionistPatients /> },
        { path: "patients/:id", element: <ReceptionistPatientDetails /> },
        { path: "register", element: <RegisterPatient /> },
        { path: "medicines", element: <RecepMedicines /> },
        { path: "medicines/:id", element: <RecepMedicineDetails /> },
        { path: "tests", element: <MedicalTests /> },
        { path: "billing", element: <ReceptionistBilling /> },
      ],
    },
  ],
},


      
    ]
  }
]);

export default router;

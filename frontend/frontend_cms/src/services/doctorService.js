import api from "./api";

/* ===========================
   APPOINTMENTS
=========================== */

// Pending appointments (no consultation yet)
export const getPendingAppointments = (search = "") =>
  api.get(`/doctor/appointments/pending/?search=${search}`);

// Appointments already consulted
export const getConsultedAppointments = (search = "") =>
   api.get(`/doctor/consultations/?search=${search}`);


/* ===========================
   CONSULTATION
=========================== */

// Start consultation
export const startConsultation = (appointmentId, data) =>
  api.post(`/consultation/${appointmentId}/`, data);

// Getconsultation
export const getConsultation = (appointmentId) =>
  api.get(`/consultation/${appointmentId}/`);


// Update consultation
export const updateConsultation = (appointmentId, data) =>
  api.put(`/consultation/${appointmentId}/`, data);



/* ===========================
   PRESCRIPTION
=========================== */

// Fetch prescription
export const getPrescription = (consultationId) =>
  api.get(`/doctor/prescription/${consultationId}/`);

// Create / Update prescription
export const savePrescription = (consultationId, data) =>
  api.post(`/doctor/prescription/${consultationId}/`, data);

export const updatePrescription = (consultationId, data) =>
  api.put(`/doctor/prescription/${consultationId}/`, data);


/* ===========================
   BILLING
=========================== */

// Fetch billing
export const getBilling = (consultationId) =>
  api.get(`/doctor/billing/${consultationId}/`);

// Create billing
export const createBilling = (consultationId, data) =>
  api.post(`/doctor/billing/${consultationId}/`, data);

export const updateBilling = (consultationId, data) =>
  api.put(`/doctor/billing/${consultationId}/`, data);

export const getMedicines = () =>
  api.get("/medicine/");

export const getMedicalTests = () =>
  api.get("/medicaltest/");


export const getDoctorDashboardStats = () => {
  return api.get("/doctor/dashboard-stats/");
};


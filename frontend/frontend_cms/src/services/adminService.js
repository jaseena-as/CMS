import api from "./api"; // <-- THIS is your axios instance

/* ================= REGISTER USER ================= */
export const registerUser = async (data) => {
  return api.post("/register/", data);
};

/* ================= USERS ================= */
export const getAllUsers = async (token) => {
  const response = await api.get("/allusers/");
  return response.data;
};

export const getDoctorProfiles = async () => {
  const response = await api.get("/doctorprofile/");
  return response.data;
};

// doctor profile by id
export const getDoctorProfile = async (id) => {
  const response = await api.get(`/doctorprofile/${id}/`);
  return response.data;
};

// update doctor profile
export const updateDoctorProfile = async (id, data) => {
  const response = await api.put(`/doctorprofile/${id}/`, data);
  return response.data;
};

// delete doctor
export const deleteDoctorProfile = async (id) => {
  const response = await api.delete(`/doctorprofile/${id}/`);
  return response.data;
};

/* ================= APPOINTMENTS ================= */
export const getAppointments = () => {
  return api.get("/appointment/");
};

/* ================= BILLING ================= */
// needs consultation_id
export const getBilling = (consultationId) => {
  return api.get(`/billing/${consultationId}/`);
};


// ================= PATIENT APIS =================

export const getPatients = async () => {
  const res = await api.get("/patientprofile/");
  return res.data.data; // assuming { success, data }
};

export const getPatientProfile = async (id) => {
  const res = await api.get(`/patientprofile/${id}/`);
  return res.data;
};

export const updatePatientProfile = async (id, data) => {
  return api.put(`/patientprofile/${id}/`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deletePatientProfile = async (id) => {
  return api.delete(`/patientprofile/${id}/`);
};

// ================= RECEPTIONIST =================

export const getAllReceptionists = async () => {
  return await api.get("/receptionistprofile/");
};

export const getReceptionistProfile = async (id) => {
  return await api.get(`/receptionistprofile/${id}/`);
};

export const updateReceptionistProfile = async (id, data) => {
  return await api.put(`/receptionistprofile/${id}/`, data);
};

export const deleteReceptionistProfile = async (id) => {
  return await api.delete(`/receptionistprofile/${id}/`);
};

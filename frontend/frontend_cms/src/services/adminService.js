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

import api from "./api"; // <-- THIS is your axios instance

/* ================= REGISTER USER ================= */
export const registerUser = async (data, token) => {
  return api.post("/register/", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

/* ================= USERS ================= */
export const getAllUsers = () => {
  return api.get("/allusers/");
};

/* ================= PROFILES ================= */
export const getDoctors = () => {
  return api.get("/doctorprofile/");
};

export const getPatients = () => {
  return api.get("/patientprofile/");
};

export const getReceptionists = () => {
  return api.get("/receptionistprofile/");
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

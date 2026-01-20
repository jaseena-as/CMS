import api from "./api"; // your configured axios instance

export const getPatientAppointments = async () => {
  const response = await api.get("/appointments/");
  return response.data;
};

export const getPatientPrescriptions = async () => {
  const response = await api.get("/patient/prescriptions/");
  return response.data;
};



export const getPatientDashboard = async () => {
  const res = await api.get("/patient/dashboard/");
  return res
};

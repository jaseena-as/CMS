import api from "./api"; // your configured axios instance

export const getPatientAppointments = async (search = "") => {
  const response = await api.get(`/appointments/?search=${search}`);
  return response.data;
};

export const getPatientPrescriptions = async (search = "") => {
  const response = await api.get(`/patient/prescriptions/?search=${search}`);
  return response.data;
};



export const getPatientDashboard = async () => {
  const res = await api.get("/patient/dashboard/");
  return res
};

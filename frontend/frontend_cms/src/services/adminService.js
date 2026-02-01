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

// export const getDoctorProfiles = async (search = "") => {
//   const response = await api.get(`/doctorprofile/?search=${search}`);
//   return response.data;
// };


export const getDoctorProfiles = async (search = "", page = 1) => {
  const response = await api.get(
    `/doctorprofile/?search=${search}&page=${page}`
  );
  return response.data; // keep full paginated response
};

// doctor profile by id
export const getDoctorProfile = async (id) => {
  const response = await api.get(`/doctorprofile/${id}/`);
  return response.data;
};

// export const getDoctorProfiles = (search = "") =>
//   api.get(`/doctors/?search=${search}`);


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

export const getPatients = async (search = "") => {
  const res = await api.get(`/patientprofile/?search=${search}`);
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

export const getAllReceptionists = async (search = "") => {
  return await api.get(`/receptionistprofile/?search=${search}`);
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



// export const getMedicines = async () => {
//   const res = await api.get("/medicine/");
//   return res.data;
// };

export const getMedicines = async (params = {}) => {
  const res = await api.get("/medicine/", { params });
  return res.data;
};

export const getMedicine = async (id) => {
  const res = await api.get(`/medicine/${id}/`);
  return res.data;
};

export const createMedicine = async (data) => {
  const res = await api.post("/medicine/", data);
  return res.data;
};

export const updateMedicine = async (id, data) => {
  const res = await api.put(`/medicine/${id}/`, data);
  return res.data;
};

export const deleteMedicine = async (id) => {
  const res = await api.delete(`/medicine/${id}/`);
  return res.data;
};



/* ================= APPOINTMENTS ================= */

// ADMIN – get all appointments
export const getAllAppointments = async (search = "") => {
  const res = await api.get(`/appointment/?search=${search}`);
  return res.data.data;
};
// export const getAllAppointments = (search = "") =>
//   api.get(`/appointment/?search=${search}`);


// ADMIN – get single appointment (optional)
export const getAppointmentById = async (id) => {
  const res = await api.get(`/appointment/${id}/`);
  return res.data.data;
};


/* ================= BILLING ================= */

// ADMIN – get billing by consultation id
export const getBillingByConsultationId = async (consultationId) => {
  const res = await api.get(`/billing/${consultationId}/`);
  return res.data.data;
};

export const getAllBillings = async (search = "") => {
  const res = await api.get(`/billing/?search=${search}`);
  return res.data.data;
};



export const getDashboardStats = async () => {
  const res = await api.get("/admin/dashboard-stats/");
  return res.data.data;
};

export const getMyProfile = async () => {
  const res = await api.get("/profile/");
  return res.data;
};


export const updateBillingStatus = (consultationId, status) =>
  api.put(`/billing/${consultationId}/`, { status });


export const deleteBilling = (consultationId) =>
  api.delete(`/billing/${consultationId}/`);


export const getPatientAppointments = (patientId) => {
  return api.get(`/patients/${patientId}/appointments/`);
};

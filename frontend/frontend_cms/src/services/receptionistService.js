import api from "./api";

// ================= APPOINTMENTS =================

// GET all appointments
// export const getAppointments = async () => {
//   const res = await api.get("/appointment/");
//   return res.data.data; // backend returns { success, data }
// };

export const getAppointments = async (search = "") =>{
  const res = await api.get(`/appointment/?search=${search}`);
  return res.data.data;
};

// GET single appointment
export const getAppointmentById = async (id) => {
  const res = await api.get(`/appointment/${id}/`);
  return res.data.data;
};

// CREATE appointment
export const createAppointment = async (data) => {
  const res = await api.post("/appointment/", data);
  return res.data;
};

// UPDATE appointment
export const updateAppointment = async (id, data) => {
  const res = await api.put(`/appointment/${id}/`, data);
  return res.data;
};

// DELETE (cancel) appointment
export const deleteAppointment = async (id) => {
  const res = await api.delete(`/appointment/${id}/`);
  return res.data;
};




/* ===== GET ALL ===== */
// export const getDoctorAvailabilities = async () => {
//   const res = await api.get("/doctor-availability/");
//   return res;
// };
export const getDoctorAvailabilities = async (search = "") => {
  const res = await api.get("/doctor-availability/", {
    params: { search } // passes ?search=value
  });
  return res;
};


/* ===== CREATE ===== */
export const createDoctorAvailability = async (data) => {
  const res = await api.post("/doctor-availability/", data);
  return res.data;
};

/* ===== UPDATE ===== */
export const updateDoctorAvailability = async (id, data) => {
  const res = await api.put(`/doctor-availability/${id}/`, data);
  return res.data;
};

/* ===== DELETE ===== */
export const deleteDoctorAvailability = async (id) => {
  const res = await api.delete(`/doctor-availability/${id}/`);
  return res.data;
};



export const getReceptionistDashboardStats = async () => {
  const res = await api.get("/receptionist/dashboard/");
  return res.data.data;
};

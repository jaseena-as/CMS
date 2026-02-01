import api from "./api";

/* ================= GET ALL MEDICAL TESTS ================= */
// export const getMedicalTests = async () => {
//   const res = await api.get("/medicaltest/");
//   return res.data.data;
// };

/* ================= CREATE MEDICAL TEST ================= */
export const createMedicalTest = async (data) => {
  const res = await api.post("/medicaltest/", data);
  return res.data;
};

/* ================= UPDATE MEDICAL TEST ================= */
export const updateMedicalTest = async (id, data) => {
  const res = await api.put(`/medicaltest/${id}/`, data);
  return res.data;
};

/* ================= DELETE MEDICAL TEST ================= */
export const deleteMedicalTest = async (id) => {
  const res = await api.delete(`/medicaltest/${id}/`);
  return res.data;
};

export const getMedicalTests = async (params = {}) => {
  const res = await api.get("/medicaltest/", { params });
  return res.data.data;
};


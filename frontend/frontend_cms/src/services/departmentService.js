import api from "./api";

// export const getDepartments = async () => {
//   const response = await api.get("/department/");
//   return response.data.data; // returns array of {id, name}
// };

/* ================= CREATE DEPARTMENT ================= */
export const createDepartment = async (data) => {
  const res = await api.post("/department/", data);
  return res.data;
};

/* ================= UPDATE DEPARTMENT ================= */
export const updateDepartment = async (id, data) => {
  const res = await api.put(`/department/${id}/`, data);
  return res.data;
};

/* ================= DELETE DEPARTMENT ================= */
export const deleteDepartment = async (id) => {
  const res = await api.delete(`/department/${id}/`);
  return res.data;
};

export const getDepartments = async (params = {}) => {
  const response = await api.get("/department/", {
    params, // enables ?search=
  });
  return response.data.data;
};




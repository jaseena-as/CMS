import { useEffect, useState } from "react";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../../services/receptionistService";
import { getPatients } from "../../services/adminService";
import { getDoctorProfiles } from "../../services/adminService";

const ReceptionistAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  
  

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    appointment_date: "",
    appointment_time: "",
    notes: "",
  });

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchAppointments = async () => {
    const res = await getAppointments();
    setAppointments(res.data || res);
  };

  const fetchPatients = async () => {
    const res = await getPatients();
    setPatients(res || res);
  };

  const fetchDoctors = async () => {
    const res = await getDoctorProfiles();
    setDoctors(res.data || res);
  };

  /* ================= HANDLERS ================= */

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      patient: "",
      doctor: "",
      appointment_date: "",
      appointment_time: "",
      notes: "",
    });
  };


const showBackendErrors = (err) => {
  console.error(err);

  const data = err.response?.data;

  if (!data) {
    alert("Something went wrong");
    return;
  }

  // If backend sends { success: false, errors: {...} }
  const errors = data.errors || data;

  if (typeof errors === "string") {
    alert(errors);
    return;
  }

  if (typeof errors === "object") {
    const messages = Object.values(errors).flat().join("\n");
    alert(messages);
    return;
  }

  alert("Action failed");
};


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      await updateAppointment(editingId, formData);
      alert("Appointment updated successfully");
    } else {
      await createAppointment(formData);
      alert("Appointment created successfully");
    }

    resetForm();
    fetchAppointments();
  } catch (err) {
    showBackendErrors(err);
  }
};


const handleDelete = async (id) => {
  if (!window.confirm("Cancel this appointment?")) return;

  try {
    await deleteAppointment(id);
    alert("Appointment cancelled");
    fetchAppointments();
  } catch (err) {
    showBackendErrors(err);
  }
};

const handleEdit = (appointment) => {
  setEditingId(appointment.id);
  setFormData({
    patient: appointment.patient,
    doctor: appointment.doctor,
    appointment_date: appointment.appointment_date,
    appointment_time: appointment.appointment_time,
    notes: appointment.notes || "",
  });
};


  /* ================= UI ================= */

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Appointments</h1>

      {/* ================= ADD / EDIT FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow space-y-4"
      >
        <h2 className="text-lg font-semibold">
          {editingId ? "Edit Appointment" : "Book Appointment"}
        </h2>

        {/* Patient */}
        <select
          name="patient"
          value={formData.patient}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name || p.user?.email}
            </option>
          ))}
        </select>

        {/* Doctor */}
        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              Dr. {d.name || d.user?.email}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="appointment_date"
          value={formData.appointment_date}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />

        <input
          type="time"
          name="appointment_time"
          value={formData.appointment_time}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          placeholder="Notes (optional)"
        />

        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Book"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ================= APPOINTMENTS LIST ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {appointments.length === 0 && (
          <p className="text-gray-500">No appointments found</p>
        )}

        {appointments.map((app) => (
          <div
            key={app.id}
            className="bg-white p-4 rounded shadow space-y-2"
          >
            <p>
              <b>Date:</b> {app.appointment_date}
            </p>
            <p>
              <b>Time:</b> {app.appointment_time}
            </p>
            <p>
              <b>Status:</b> {app.status}
            </p>
            <p>
              <b>Doctor:</b> {app.doctor_name}
            </p>
            <p>
              <b>Patient:</b> {app.patient_name}
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleEdit(app)}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(app.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceptionistAppointments;

import { useEffect, useState } from "react";
import {getDoctorProfiles,} from "../../services/adminService";
import{
  getDoctorAvailabilities,
  createDoctorAvailability,
  updateDoctorAvailability,
  deleteDoctorAvailability,
} from "../../services/receptionistService";

const DAYS = [
  { value: "SUN", label: "Sunday" },
  { value: "MON", label: "Monday" },
  { value: "TUE", label: "Tuesday" },
  { value: "WED", label: "Wednesday" },
  { value: "THU", label: "Thursday" },
  { value: "FRI", label: "Friday" },
  { value: "SAT", label: "Saturday" },
];

const SHIFTS = ["MORNING", "EVENING", "NIGHT"];

export default function DoctorAvailability() {
  const [doctors, setDoctors] = useState([]);
  const [availabilities, setAvailabilities] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    doctor: "",
    day: "",
    start_time: "",
    end_time: "",
    shift: "",
  });

  /* ---------------- FETCH ALL ---------------- */
  const fetchAll = async () => {
    try {
      const [docRes, availRes] = await Promise.all([
        getDoctorProfiles(),
        getDoctorAvailabilities(),
      ]);

      setDoctors(docRes.data || []);
      setAvailabilities(availRes.data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* ---------------- FORM HANDLERS ---------------- */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      doctor: "",
      day: "",
      start_time: "",
      end_time: "",
      shift: "",
    });
    setEditingId(null);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateDoctorAvailability(editingId, form);
        alert("Availability updated successfully");
      } else {
        await createDoctorAvailability(form);
        alert("Availability created successfully");
      }
      resetForm();
      fetchAll();
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  /* ---------------- EDIT ---------------- */
  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      doctor: item.doctor,
      day: item.day,
      start_time: item.start_time,
      end_time: item.end_time,
      shift: item.shift || "",
    });
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this availability?")) return;
    try {
      await deleteDoctorAvailability(id);
      fetchAll();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">
        Doctor Availability Management
      </h2>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-8 grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.name}
            </option>
          ))}
        </select>

        <select
          name="day"
          value={form.day}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        >
          <option value="">Day</option>
          {DAYS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>

        <input
          type="time"
          name="start_time"
          value={form.start_time}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />

        <input
          type="time"
          name="end_time"
          value={form.end_time}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />

        <select
          name="shift"
          value={form.shift}
          onChange={handleChange}
          className="border rounded px-3 py-2"
        >
          <option value="">Shift</option>
          {SHIFTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="md:col-span-5 flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            {editingId ? "Update Availability" : "Add Availability"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 text-white px-6 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ================= LIST ================= */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Doctor</th>
              <th className="p-3">Day</th>
              <th className="p-3">Start</th>
              <th className="p-3">End</th>
              <th className="p-3">Shift</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {availabilities.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No availabilities found
                </td>
              </tr>
            )}

            {availabilities.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{item.doctor_name}</td>
                <td className="p-3 text-center">{item.day}</td>
                <td className="p-3 text-center">{item.start_time}</td>
                <td className="p-3 text-center">{item.end_time}</td>
                <td className="p-3 text-center">{item.shift || "-"}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

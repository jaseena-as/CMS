import { useEffect, useState } from "react";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../../services/receptionistService";
import { getPatients } from "../../services/adminService";
import { getDoctorProfiles } from "../../services/adminService";
import { formatDateDMY } from "../utils";
import { toast } from "react-toastify";

const ReceptionistAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);

  
  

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

  // const fetchAppointments = async () => {
  //   const res = await getAppointments();
  //   setAppointments(res.data || res);
  // };

  const fetchAppointments = async (query = "") => {
  const res = await getAppointments(query);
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
    toast.error("Something went wrong");
    return;
  }

  // If backend sends { success: false, errors: {...} }
  const errors = data.errors || data;

  if (typeof errors === "string") {
    toast.error(errors);
    return;
  }

  if (typeof errors === "object") {
    const messages = Object.values(errors).flat().join("\n");
    toast.error(messages);
    return;
  }

  toast.error("Action failed");
};


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      await updateAppointment(editingId, formData);
      toast.success("Appointment updated successfully");
    } else {
      await createAppointment(formData);
      toast.success("Appointment created successfully");
    }

    resetForm();
    fetchAppointments();
  } catch (err) {
    showBackendErrors(err);
  }finally{
    setLoading(false);
  }
};


const handleDelete = async (id) => {
  if (!window.confirm("Cancel this appointment?")) return;

  try {
    await deleteAppointment(id);
    toast.success("Appointment cancelled");
    fetchAppointments();
  } catch (err) {
    showBackendErrors(err);
  }finally{
    setLoading(False)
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

const handleSearch = (e) => {
  const value = e.target.value;
  setSearch(value);

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  const timeout = setTimeout(() => {
    fetchAppointments(value);
  }, 400); // debounce delay

  setSearchTimeout(timeout);
};


  /* ================= UI ================= */

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-semibold">Appointments</h1>

//       {/* ================= ADD / EDIT FORM ================= */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-4 rounded shadow space-y-4"
//       >
//         <h2 className="text-lg font-semibold">
//           {editingId ? "Edit Appointment" : "Book Appointment"}
//         </h2>

//         {/* Patient */}
//         <select
//           name="patient"
//           value={formData.patient}
//           onChange={handleChange}
//           className="w-full border rounded px-3 py-2"
//           required
//         >
//           <option value="">Select Patient</option>
//           {patients.map((p) => (
//             <option key={p.id} value={p.id}>
//               {p.name || p.user?.email}
//             </option>
//           ))}
//         </select>

//         {/* Doctor */}
//         <select
//           name="doctor"
//           value={formData.doctor}
//           onChange={handleChange}
//           className="w-full border rounded px-3 py-2"
//           required
//         >
//           <option value="">Select Doctor</option>
//           {doctors.map((d) => (
//             <option key={d.id} value={d.id}>
//               Dr. {d.name || d.user?.email}
//             </option>
//           ))}
//         </select>

//         <input
//           type="date"
//           name="appointment_date"
//           value={formData.appointment_date}
//           onChange={handleChange}
//           className="w-full border rounded px-3 py-2"
//           required
//         />

//         <input
//           type="time"
//           name="appointment_time"
//           value={formData.appointment_time}
//           onChange={handleChange}
//           className="w-full border rounded px-3 py-2"
//           required
//         />

//         <textarea
//           name="notes"
//           value={formData.notes}
//           onChange={handleChange}
//           className="w-full border rounded px-3 py-2"
//           placeholder="Notes (optional)"
//         />

//         <div className="flex gap-2">
//           <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
//             {editingId ? "Update" : "Book"}
//           </button>

//           {editingId && (
//             <button
//               type="button"
//               onClick={resetForm}
//               className="border px-4 py-2 rounded"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       {/* ================= APPOINTMENTS LIST ================= */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {appointments.length === 0 && (
//           <p className="text-gray-500">No appointments found</p>
//         )}

//         {appointments.map((app) => (
//           <div
//             key={app.id}
//             className="bg-white p-4 rounded shadow space-y-2"
//           >
//             <p>
//               <b>Date:</b> {app.appointment_date}
//             </p>
//             <p>
//               <b>Time:</b> {app.appointment_time}
//             </p>
//             <p>
//               <b>Status:</b> {app.status}
//             </p>
//             <p>
//               <b>Doctor:</b> {app.doctor_name}
//             </p>
//             <p>
//               <b>Patient:</b> {app.patient_name}
//             </p>

//             <div className="flex gap-3 pt-2">
//               <button
//                 onClick={() => handleEdit(app)}
//                 className="text-blue-600 hover:underline"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(app.id)}
//                 className="text-red-600 hover:underline"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ReceptionistAppointments;

// if (loading) return <p className="p-6">Loading ....</p>;

return (
  <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
    {/* Page Title */}
    <div>
      <h1 className="text-3xl font-semibold text-gray-800">
        Appointments
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Manage patient appointments efficiently
      </p>
    </div>

    {/* ================= ADD / EDIT FORM ================= */}
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5 max-w-3xl"
    >
      <h2 className="text-lg font-semibold text-gray-700">
        {editingId ? "Edit Appointment" : "Book New Appointment"}
      </h2>

      {/* Patient */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Patient
        </label>
        <select
          name="patient"
          value={formData.patient}
          onChange={handleChange}
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name || p.user?.email}
            </option>
          ))}
        </select>
      </div>

      {/* Doctor */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Doctor
        </label>
        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              Dr. {d.name || d.user?.email}
            </option>
          ))}
        </select>
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Appointment Date
          </label>
          <input
            type="date"
            name="appointment_date"
            value={formData.appointment_date}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Appointment Time
          </label>
          <input
            type="time"
            name="appointment_time"
            value={formData.appointment_time}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
          placeholder="Optional notes for doctor"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
          {editingId ? "Update Appointment" : "Book Appointment"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>

    <div className="flex flex-col sm:flex-row gap-3 mb-4">
  <div className="relative w-full sm:w-96">
    <input
      type="text"
      value={search}
      onChange={handleSearch}
      placeholder="Search by doctor, patient or date..."
      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
    />
    <span className="absolute left-3 top-2.5 text-gray-400">
      🔍
    </span>
  </div>
</div>


    {/* ================= APPOINTMENTS LIST ================= */}
    <div>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Scheduled Appointments
      </h2>

      {appointments.length === 0 ? (
        <p className="text-gray-500">No appointments found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {appointments.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
            >
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium text-gray-700">Date:</span>{" "}
                  {formatDateDMY(app.appointment_date)}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Time:</span>{" "}
                  {app.appointment_time}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Doctor:</span>{" "}
                  {app.doctor_name}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Patient:</span>{" "}
                  {app.patient_name}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Status:</span>{" "}
                  <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">
                    {app.status}
                  </span>
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => handleEdit(app)}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(app.id)}
                  className="text-red-600 font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)
};

export default  ReceptionistAppointments;
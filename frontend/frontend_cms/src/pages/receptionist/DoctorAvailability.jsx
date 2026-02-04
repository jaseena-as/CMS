import { useEffect, useState } from "react";
import {getDoctorProfiles,} from "../../services/adminService";
import{
  getDoctorAvailabilities,
  createDoctorAvailability,
  updateDoctorAvailability,
  deleteDoctorAvailability,
} from "../../services/receptionistService";
import { toast } from "react-toastify";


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
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");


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
        getDoctorAvailabilities(search),
      ]);

      setDoctors(docRes.data || []);
      setAvailabilities(availRes.data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
  const delayDebounceFn = setTimeout(() => {
    fetchAll(search);
  }, 300); // small debounce

  return () => clearTimeout(delayDebounceFn);
}, [search]);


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
        toast.success("Availability updated successfully");
      } else {
        await createDoctorAvailability(form);
        toast.success("Availability created successfully");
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
      toast.success("Availability deleted successfully");
      fetchAll();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };


  if (loading) return <p className="p-6">Loading ....</p>;


//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-semibold mb-6">
//         Doctor Availability Management
//       </h2>

//       {/* ================= FORM ================= */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded-lg shadow mb-8 grid grid-cols-1 md:grid-cols-5 gap-4"
//       >
//         <select
//           name="doctor"
//           value={form.doctor}
//           onChange={handleChange}
//           required
//           className="border rounded px-3 py-2"
//         >
//           <option value="">Select Doctor</option>
//           {doctors.map((doc) => (
//             <option key={doc.id} value={doc.id}>
//               {doc.name}
//             </option>
//           ))}
//         </select>

//         <select
//           name="day"
//           value={form.day}
//           onChange={handleChange}
//           required
//           className="border rounded px-3 py-2"
//         >
//           <option value="">Day</option>
//           {DAYS.map((d) => (
//             <option key={d.value} value={d.value}>
//               {d.label}
//             </option>
//           ))}
//         </select>

//         <input
//           type="time"
//           name="start_time"
//           value={form.start_time}
//           onChange={handleChange}
//           required
//           className="border rounded px-3 py-2"
//         />

//         <input
//           type="time"
//           name="end_time"
//           value={form.end_time}
//           onChange={handleChange}
//           required
//           className="border rounded px-3 py-2"
//         />

//         <select
//           name="shift"
//           value={form.shift}
//           onChange={handleChange}
//           className="border rounded px-3 py-2"
//         >
//           <option value="">Shift</option>
//           {SHIFTS.map((s) => (
//             <option key={s} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>

//         <div className="md:col-span-5 flex gap-3">
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-6 py-2 rounded"
//           >
//             {editingId ? "Update Availability" : "Add Availability"}
//           </button>

//           {editingId && (
//             <button
//               type="button"
//               onClick={resetForm}
//               className="bg-gray-400 text-white px-6 py-2 rounded"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       {/* ================= LIST ================= */}
//       <div className="bg-white rounded-lg shadow overflow-x-auto">
//         <table className="w-full border-collapse">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-3 text-left">Doctor</th>
//               <th className="p-3">Day</th>
//               <th className="p-3">Start</th>
//               <th className="p-3">End</th>
//               <th className="p-3">Shift</th>
//               <th className="p-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {availabilities.length === 0 && (
//               <tr>
//                 <td colSpan="6" className="p-4 text-center text-gray-500">
//                   No availabilities found
//                 </td>
//               </tr>
//             )}

//             {availabilities.map((item) => (
//               <tr key={item.id} className="border-t">
//                 <td className="p-3">{item.doctor_name}</td>
//                 <td className="p-3 text-center">{item.day}</td>
//                 <td className="p-3 text-center">{item.start_time}</td>
//                 <td className="p-3 text-center">{item.end_time}</td>
//                 <td className="p-3 text-center">{item.shift || "-"}</td>
//                 <td className="p-3 text-center space-x-2">
//                   <button
//                     onClick={() => handleEdit(item)}
//                     className="text-blue-600"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(item.id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


return (
  <div className="p-6 bg-gray-50 min-h-screen space-y-8">
    {/* Page Header */}
    <div>
      <h2 className="text-3xl font-semibold text-gray-800">
        Doctor Availability
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Manage doctor working days and shifts
      </p>
    </div>

    {/* ================= FORM ================= */}
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-5 gap-4"
    >
      {/* Doctor */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Doctor
        </label>
        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          required
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.name || doc.user?.email}
            </option>
          ))}
        </select>
      </div>

      {/* Day */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Day
        </label>
        <select
          name="day"
          value={form.day}
          onChange={handleChange}
          required
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select Day</option>
          {DAYS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {/* Start Time */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Start Time
        </label>
        <input
          type="time"
          name="start_time"
          value={form.start_time}
          onChange={handleChange}
          required
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* End Time */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          End Time
        </label>
        <input
          type="time"
          name="end_time"
          value={form.end_time}
          onChange={handleChange}
          required
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Shift */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Shift
        </label>
        <select
          name="shift"
          value={form.shift}
          onChange={handleChange}
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Shift</option>
          {SHIFTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Buttons */}
      <div className="md:col-span-5 flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
        >
          {editingId ? "Update Availability" : "Add Availability"}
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

    <div className="flex justify-end mb-4">
    <input
      type="text"
      placeholder="Search by doctor email or day..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
  </div>


    {/* ================= LIST ================= */}
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 text-sm text-gray-600">
          <tr>
            <th className="p-4 text-left font-medium">Doctor</th>
            <th className="p-4 text-center font-medium">Day</th>
            <th className="p-4 text-center font-medium">Start</th>
            <th className="p-4 text-center font-medium">End</th>
            <th className="p-4 text-center font-medium">Shift</th>
            <th className="p-4 text-center font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="text-sm">
          {availabilities.length === 0 && (
            <tr>
              <td
                colSpan="6"
                className="p-6 text-center text-gray-500"
              >
                No availabilities found
              </td>
            </tr>
          )}

          {availabilities.map((item) => (
            <tr
              key={item.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="p-4">{item.doctor_name}</td>
              <td className="p-4 text-center">{item.day}</td>
              <td className="p-4 text-center">{item.start_time}</td>
              <td className="p-4 text-center">{item.end_time}</td>
              <td className="p-4 text-center">
                {item.shift ? (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700">
                    {item.shift}
                  </span>
                ) : (
                  "-"
                )}
              </td>
              <td className="p-4 text-center space-x-4">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 font-medium hover:underline"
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
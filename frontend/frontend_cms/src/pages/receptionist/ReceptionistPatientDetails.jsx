// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getPatientProfile,
//   updatePatientProfile,
//   deletePatientProfile,
// } from "../../services/adminService";

// const PatientDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [patient, setPatient] = useState(null);   // overview
//   const [formData, setFormData] = useState({});   // edit form
//   const [photoFile, setPhotoFile] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(false);

//   useEffect(() => {
//     fetchPatient();
//   }, []);

//   const fetchPatient = async () => {
//     try {
//       const res = await getPatientProfile(id);
//       setPatient(res.data);
//       setFormData(res.data);
//       setPreview(res.data.photo); // ✅ backend image path
//       setLoading(false);
//     } catch (err) {
//       alert("Failed to load patient profile");
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setPhotoFile(file);
//     setPreview(URL.createObjectURL(file)); // preview only
//   };

//   const handleUpdate = async () => {
//     setUpdating(true);
//     try {
//       const fd = new FormData();

//       Object.keys(formData).forEach((key) => {
//         if (formData[key] !== null && key !== "photo") {
//           fd.append(key, formData[key]);
//         }
//       });

//       if (photoFile) {
//         fd.append("photo", photoFile);
//       }

//       await updatePatientProfile(id, fd);

//       await fetchPatient(); // ✅ sync overview
//       alert("Patient profile updated successfully");
//     } catch (err) {
//       alert("Update failed");
//     }
//     setUpdating(false);
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this patient?")) return;
//     try {
//       await deletePatientProfile(id);
//       alert("Patient deleted");
//       navigate("/admin/patients");
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   if (loading) return <p className="p-6">Loading patient profile...</p>;

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-semibold">Patient Profile</h1>
//         <button
//           onClick={handleDelete}
//           className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
//         >
//           Delete Patient
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* ================= PROFILE OVERVIEW ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-3">
//           <h2 className="text-lg font-semibold mb-2">Profile Overview</h2>

//           <div className="flex justify-center mb-4">
//             <img
//               src={
//                 preview
//                   ? preview.startsWith("blob:")
//                     ? preview
//                     : `${import.meta.env.VITE_MEDIA_URL}${preview}`
//                   : "/placeholder.png"
//               }
//               alt="Patient"
//               className="w-32 h-32 rounded-full object-cover border"
//             />
//           </div>

//           <ProfileItem label="Email" value={patient.user?.email} />
//           <ProfileItem label="Name" value={patient.name} />
//           <ProfileItem label="Gender" value={patient.gender} />
//           <ProfileItem label="DOB" value={patient.dob} />
//           <ProfileItem label="Age" value={patient.age} />
//           <ProfileItem label="Phone" value={patient.phone} />
//           <ProfileItem label="Blood Group" value={patient.blood_group} />
//           <ProfileItem label="Emergency Contact" value={patient.emergency_contact} />
//           <ProfileItem label="Address" value={patient.address} />
//           <ProfileItem label="Active" value={patient.is_active ? "Yes" : "No"} />
//         </div>

//         {/* ================= EDIT FORM ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-4">
//           <h2 className="text-lg font-semibold mb-2">Edit Patient Profile</h2>

//           <InputField label="Name" name="name" value={formData.name || ""} onChange={handleChange} />

//           <InputField
//             label="Date of Birth"
//             name="dob"
//             type="date"
//             value={formData.dob || ""}
//             onChange={handleChange}
//           />

//           <select
//             name="gender"
//             value={formData.gender || ""}
//             onChange={handleChange}
//             className="w-full border rounded px-3 py-2"
//           >
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>

//           <InputField label="Phone" name="phone" value={formData.phone || ""} onChange={handleChange} />

//           <InputField
//             label="Blood Group"
//             name="blood_group"
//             value={formData.blood_group || ""}
//             onChange={handleChange}
//           />

//           <InputField
//             label="Emergency Contact"
//             name="emergency_contact"
//             value={formData.emergency_contact || ""}
//             onChange={handleChange}
//           />

//           <div>
//             <label className="block text-sm font-medium mb-1">Address</label>
//             <textarea
//               name="address"
//               value={formData.address || ""}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2"
//             />
//           </div>

//           {/* PHOTO */}
//           <div>
//             <label className="block text-sm font-medium mb-1">Profile Photo</label>
//             <input type="file" accept="image/*" onChange={handlePhotoChange} />
//           </div>

//           <button
//             onClick={handleUpdate}
//             disabled={updating}
//             className={`w-full py-2 rounded text-white ${
//               updating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {updating ? "Updating..." : "Update Profile"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ================= REUSABLE ================= */

// const ProfileItem = ({ label, value }) => (
//   <div className="flex justify-between py-1 text-sm">
//     <span className="text-gray-500">{label}</span>
//     <span className="font-medium">{value || "-"}</span>
//   </div>
// );

// const InputField = ({ label, ...props }) => (
//   <div>
//     <label className="block text-sm font-medium mb-1">{label}</label>
//     <input {...props} className="w-full border rounded px-3 py-2" />
//   </div>
// );

// export default PatientDetails;



// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getPatientProfile,
//   updatePatientProfile,
//   deletePatientProfile,
// } from "../../services/adminService";

// const PatientDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [patient, setPatient] = useState(null);   // overview
//   const [formData, setFormData] = useState({});   // edit form
//   const [photoFile, setPhotoFile] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(false);

//   const [appointments, setAppointments] = useState([]);
//   const [loadingAppointments, setLoadingAppointments] = useState(true);


//   useEffect(() => {
//     fetchPatient();
//   }, []);

//   const fetchPatient = async () => {
//     try {
//       const res = await getPatientProfile(id);
//       setPatient(res.data);
//       setFormData(res.data);
//       setPreview(res.data.photo); // ✅ backend image path
//       setLoading(false);
//     } catch (err) {
//       alert("Failed to load patient profile");
//       setLoading(false);
//     }
//   };

  

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setPhotoFile(file);
//     setPreview(URL.createObjectURL(file)); // preview only
//   };

//   const handleUpdate = async () => {
//     setUpdating(true);
//     try {
//       const fd = new FormData();

//       Object.keys(formData).forEach((key) => {
//         if (formData[key] !== null && key !== "photo") {
//           fd.append(key, formData[key]);
//         }
//       });

//       if (photoFile) {
//         fd.append("photo", photoFile);
//       }

//       await updatePatientProfile(id, fd);

//       await fetchPatient(); // ✅ sync overview
//       alert("Patient profile updated successfully");
//     } catch (err) {
//       alert("Update failed");
//     }
//     setUpdating(false);
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this patient?")) return;
//     try {
//       await deletePatientProfile(id);
//       alert("Patient deleted");
//       navigate("/admin/patients");
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   if (loading) return <p className="p-6">Loading patient profile...</p>;

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-semibold">Patient Profile</h1>
//         <button
//           onClick={handleDelete}
//           className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
//         >
//           Delete Patient
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* ================= PROFILE OVERVIEW ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-3">
//           <h2 className="text-lg font-semibold mb-2">Profile Overview</h2>

//           <div className="flex justify-center mb-4">
//             <img
//               src={
//                 preview
//                   ? preview.startsWith("blob:")
//                     ? preview
//                     : `${import.meta.env.VITE_MEDIA_URL}${preview}`
//                   : "/placeholder.png"
//               }
//               alt="Patient"
//               className="w-32 h-32 rounded-full object-cover border"
//             />
//           </div>

//           <ProfileItem label="Email" value={patient.user?.email} />
//           <ProfileItem label="Name" value={patient.name} />
//           <ProfileItem label="Gender" value={patient.gender} />
//           <ProfileItem label="DOB" value={patient.dob} />
//           <ProfileItem label="Age" value={patient.age} />
//           <ProfileItem label="Phone" value={patient.phone} />
//           <ProfileItem label="Blood Group" value={patient.blood_group} />
//           <ProfileItem label="Emergency Contact" value={patient.emergency_contact} />
//           <ProfileItem label="Address" value={patient.address} />
//           <ProfileItem label="Active" value={patient.is_active ? "Yes" : "No"} />
//         </div>

//         {/* ================= EDIT FORM ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-4">
//           <h2 className="text-lg font-semibold mb-2">Edit Patient Profile</h2>

//           <InputField label="Name" name="name" value={formData.name || ""} onChange={handleChange} />

//           <InputField
//             label="Date of Birth"
//             name="dob"
//             type="date"
//             value={formData.dob || ""}
//             onChange={handleChange}
//           />

//           <select
//             name="gender"
//             value={formData.gender || ""}
//             onChange={handleChange}
//             className="w-full border rounded px-3 py-2"
//           >
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>

//           <InputField label="Phone" name="phone" value={formData.phone || ""} onChange={handleChange} />

//           <InputField
//             label="Blood Group"
//             name="blood_group"
//             value={formData.blood_group || ""}
//             onChange={handleChange}
//           />

//           <InputField
//             label="Emergency Contact"
//             name="emergency_contact"
//             value={formData.emergency_contact || ""}
//             onChange={handleChange}
//           />

//           <div>
//             <label className="block text-sm font-medium mb-1">Address</label>
//             <textarea
//               name="address"
//               value={formData.address || ""}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2"
//             />
//           </div>

//           {/* PHOTO */}
//           <div>
//             <label className="block text-sm font-medium mb-1">Profile Photo</label>
//             <input type="file" accept="image/*" onChange={handlePhotoChange} />
//           </div>

//           <button
//             onClick={handleUpdate}
//             disabled={updating}
//             className={`w-full py-2 rounded text-white ${
//               updating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {updating ? "Updating..." : "Update Profile"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ================= REUSABLE ================= */

// const ProfileItem = ({ label, value }) => (
//   <div className="flex justify-between py-1 text-sm">
//     <span className="text-gray-500">{label}</span>
//     <span className="font-medium">{value || "-"}</span>
//   </div>
// );

// const InputField = ({ label, ...props }) => (
//   <div>
//     <label className="block text-sm font-medium mb-1">{label}</label>
//     <input {...props} className="w-full border rounded px-3 py-2" />
//   </div>
// );

// export default PatientDetails;


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getPatientProfile,
  updatePatientProfile,
  deletePatientProfile,
  getPatientAppointments,
} from "../../services/adminService";
import { formatDateDMY } from "../utils";

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [formData, setFormData] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchPatient();
    fetchPatientAppointments();
  }, []);

  const fetchPatient = async () => {
    try {
      const res = await getPatientProfile(id);
      setPatient(res.data);
      setFormData(res.data);
      setPreview(res.data.photo);
      setLoading(false);
    } catch {
      toast.error("Failed to load patient profile");
      setLoading(false);
    }
  };

  const fetchPatientAppointments = async () => {
    try {
      const res = await getPatientAppointments(id);
      setAppointments(res.data.data || []);
    } catch {
      console.error("Failed to fetch appointments");
    } finally {
      setLoadingAppointments(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      const fd = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && key !== "photo") {
          fd.append(key, formData[key]);
        }
      });
      if (photoFile) fd.append("photo", photoFile);

      await updatePatientProfile(id, fd);
      await fetchPatient();
      toast.success("Patient profile updated");
    } catch {
      toast.error("Update failed");
    }
    setUpdating(false);
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this patient?")) return;
    await deletePatientProfile(id);
    // toast.success("Patient profile deleted");
    navigate("/receptionist/patients");
  };

  if (loading) return <p className="p-6">Loading patient profile...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-8">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Patient Profile
        </h1>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg shadow-sm"
        >
          Delete Patient
        </button>
      </div>

      {/* PROFILE + EDIT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* OVERVIEW */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Profile Overview</h2>

          <div className="flex justify-center">
            <img
              src={
                preview
                  ? preview.startsWith("blob:")
                    ? preview
                    : `${import.meta.env.VITE_MEDIA_URL}${preview}`
                  : "/placeholder.png"
              }
              className="w-32 h-32 rounded-full object-cover ring-4 ring-gray-100"
            />
          </div>

          <div className="divide-y">
            <ProfileItem label="Email" value={patient.user?.email} />
            <ProfileItem label="Name" value={patient.name} />
            <ProfileItem label="Gender" value={patient.gender} />
            <ProfileItem label="DOB" value={patient.dob} />
            <ProfileItem label="Age" value={patient.age} />
            <ProfileItem label="Phone" value={patient.phone} />
            <ProfileItem label="Blood Group" value={patient.blood_group} />
            <ProfileItem label="Emergency Contact" value={patient.emergency_contact} />
            <ProfileItem label="Address" value={patient.address} />
            <ProfileItem label="Active" value={patient.is_active ? "Yes" : "No"} />
          </div>
        </div>

        {/* EDIT FORM */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Edit Patient</h2>

          <InputField label="Name" name="name" value={formData.name || ""} onChange={handleChange} />

          <InputField
            label="Date of Birth"
            name="dob"
            type="date"
            value={formData.dob || ""}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={formData.gender || ""}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <InputField label="Phone" name="phone" value={formData.phone || ""} onChange={handleChange} />
          <InputField label="Blood Group" name="blood_group" value={formData.blood_group || ""} onChange={handleChange} />
          <InputField label="Emergency Contact" name="emergency_contact" value={formData.emergency_contact || ""} onChange={handleChange} />

          <textarea
            name="address"
            value={formData.address || ""}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Address"
          />

          <input type="file" accept="image/*" onChange={handlePhotoChange} />

          <button
            onClick={handleUpdate}
            disabled={updating}
            className={`w-full py-2 rounded-lg text-white ${
              updating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {updating ? "Updating..." : "Update Profile"}
          </button>
        </div>
      </div>

      {/* APPOINTMENTS */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">
          Appointment History
        </h2>

        {loadingAppointments && <p className="text-gray-500">Loading...</p>}
        {!loadingAppointments && appointments.length === 0 && (
          <p className="text-gray-500">No appointments found</p>
        )}

        <div className="space-y-4">
          {appointments.map((app) => (
            <div
              key={app.id}
              className="p-4 border rounded-xl flex justify-between items-center hover:bg-gray-50 transition"
            >
              <div>
                <p className="font-medium">Dr. {app.doctor_name}</p>
                <p className="text-sm text-gray-500">
                  {formatDateDMY(app.appointment_date)} • {app.appointment_time}
                </p>
              </div>

              <span
                className={`px-4 py-1 rounded-full text-sm font-medium ${
                  app.status === "COMPLETED"
                    ? "bg-green-100 text-green-700"
                    : app.status === "CANCELLED"
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {app.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* REUSABLE */
const ProfileItem = ({ label, value }) => (
  <div className="flex justify-between py-2 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value || "-"}</span>
  </div>
);

const InputField = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input {...props} className="w-full border rounded-lg px-3 py-2" />
  </div>
);

export default PatientDetails;


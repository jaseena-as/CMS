// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getReceptionistProfile,
//   updateReceptionistProfile,
//   deleteReceptionistProfile,
// } from "../../services/adminService";

// const ReceptionistDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [receptionist, setReceptionist] = useState(null); // overview
//   const [formData, setFormData] = useState({});           // edit
//   const [photoFile, setPhotoFile] = useState(null);       // selected file
//   const [preview, setPreview] = useState(null);           // image preview

//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(false);

//   useEffect(() => {
//     fetchReceptionist();
//   }, []);

//   const fetchReceptionist = async () => {
//     try {
//       const res = await getReceptionistProfile(id);
//       setReceptionist(res.data.data);
//       setFormData(res.data.data);
//       setPreview(res.data.data.photo); // ✅ backend image
//     } catch (err) {
//       alert("Failed to load receptionist");
//     }
//     setLoading(false);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // ✅ PHOTO HANDLER (same as doctor)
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

//       await updateReceptionistProfile(id, fd);

//       // ✅ refetch so overview + refresh stays updated
//       await fetchReceptionist();

//       alert("Receptionist updated successfully");
//     } catch (err) {
//       alert("Update failed");
//     }
//     setUpdating(false);
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Delete this receptionist?")) return;
//     try {
//       await deleteReceptionistProfile(id);
//       alert("Receptionist deleted");
//       navigate("/admin/receptionists");
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   if (loading) return <p className="p-6">Loading receptionist...</p>;

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-semibold">Receptionist Profile</h1>
//         <button
//           onClick={handleDelete}
//           className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
//         >
//           Delete Receptionist
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* ================= OVERVIEW ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-3">
//           <h2 className="text-lg font-semibold mb-2">Profile Overview</h2>

//           {/* ✅ PHOTO DISPLAY */}
//           <div className="flex justify-center mb-4">
//             <img
//               src={
//                 preview
//                   ? preview.startsWith("blob:")
//                     ? preview
//                     : `${import.meta.env.VITE_MEDIA_URL}${preview}`
//                   : "/placeholder.png"
//               }
//               alt="Receptionist"
//               className="w-32 h-32 rounded-full object-cover border"
//             />
//           </div>

//           <ProfileItem label="Email" value={receptionist.user.email} />
//           <ProfileItem label="Role" value={receptionist.user.role} />
//           <ProfileItem
//             label="Active"
//             value={receptionist.user.is_active ? "Yes" : "No"}
//           />

//           <hr />

//           <ProfileItem label="Name" value={receptionist.name} />
//           <ProfileItem label="Phone" value={receptionist.phone} />
//           <ProfileItem label="Shift" value={receptionist.shift} />
//           <ProfileItem label="Address" value={receptionist.address} />
//           <ProfileItem label="DOB" value={receptionist.dob} />
//         </div>

//         {/* ================= EDIT ================= */}
//         <div className="bg-white rounded shadow p-6 space-y-4">
//           <h2 className="text-lg font-semibold mb-2">Edit Receptionist</h2>

//           <InputField
//             label="Name"
//             name="name"
//             value={formData.name || ""}
//             onChange={handleChange}
//           />

//           <InputField
//             label="Phone"
//             name="phone"
//             value={formData.phone || ""}
//             onChange={handleChange}
//           />

//           <InputField
//             label="Shift"
//             name="shift"
//             value={formData.shift || ""}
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

//           <InputField
//             label="Date of Birth"
//             name="dob"
//             type="date"
//             value={formData.dob || ""}
//             onChange={handleChange}
//           />

//           {/* ✅ PHOTO INPUT */}
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Profile Photo
//             </label>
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
//   <div className="flex justify-between text-sm py-1">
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

// export default ReceptionistDetails;



import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getReceptionistProfile,
  updateReceptionistProfile,
  deleteReceptionistProfile,
} from "../../services/adminService";
import { formatDateDMY } from "../utils"
import { toast } from "react-toastify";

const ReceptionistDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [receptionist, setReceptionist] = useState(null);
  const [formData, setFormData] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchReceptionist();
  }, []);

  const fetchReceptionist = async () => {
    try {
      const res = await getReceptionistProfile(id);
      setReceptionist(res.data.data);
      setFormData(res.data.data);
      setPreview(res.data.data.photo);
    } catch {
      toast.success("Failed to load receptionist");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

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

      await updateReceptionistProfile(id, fd);
      await fetchReceptionist();

      toast.success("Receptionist updated successfully");
    } catch {
      toast.error("Update failed");
    }
    setUpdating(false);
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this receptionist?")) return;
    try {
      await deleteReceptionistProfile(id);
      toast.success("Receptionist deleted");
      navigate("/admin/receptionists");
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading)
    return <p className="p-6 text-gray-500">Loading receptionist...</p>;

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">
          Receptionist Profile
        </h1>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
        >
          Delete Receptionist
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* ================= OVERVIEW ================= */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Profile Overview
          </h2>

          <div className="flex justify-center mb-6">
            <img
              src={
                preview
                  ? preview.startsWith("blob:")
                    ? preview
                    : `${import.meta.env.VITE_MEDIA_URL}${preview}`
                  : "/placeholder.png"
              }
              alt="Receptionist"
              className="w-36 h-36 rounded-xl object-cover border shadow-sm"
            />
          </div>

          <div className="space-y-2">
            <ProfileItem label="Email" value={receptionist.user.email} />
            <ProfileItem label="Role" value={receptionist.user.role} />
            <ProfileItem
              label="Active"
              value={receptionist.user.is_active ? "Yes" : "No"}
            />
          </div>

          <div className="my-4 border-t" />

          <div className="space-y-2">
            <ProfileItem label="Name" value={receptionist.name} />
            <ProfileItem label="Phone" value={receptionist.phone} />
            <ProfileItem label="Shift" value={receptionist.shift} />
            <ProfileItem label="Address" value={receptionist.address} />
            <ProfileItem label="DOB" value={formatDateDMY(receptionist.dob)} />
          </div>
        </div>

        {/* ================= EDIT ================= */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Edit Receptionist
          </h2>

          <div className="space-y-4">
            <InputField
              label="Name"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
            />

            <InputField
              label="Phone"
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
            />

            <InputField
              label="Shift"
              name="shift"
              value={formData.shift || ""}
              onChange={handleChange}
            />

            <div>
              <label className="block text-sm font-medium mb-1">
                Address
              </label>
              <textarea
                name="address"
                value={formData.address || ""}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <InputField
              label="Date of Birth"
              name="dob"
              type="date"
              value={formData.dob || ""}
              onChange={handleChange}
            />

            <div>
              <label className="block text-sm font-medium mb-1">
                Profile Photo
              </label>
              <input type="file" accept="image/*" onChange={handlePhotoChange} />
            </div>

            <button
              onClick={handleUpdate}
              disabled={updating}
              className={`w-full py-2.5 rounded-lg text-white font-medium transition ${
                updating
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {updating ? "Updating..." : "Update Profile"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= REUSABLE ================= */

const ProfileItem = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium text-gray-800">{value || "-"}</span>
  </div>
);

const InputField = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      {...props}
      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

export default ReceptionistDetails;


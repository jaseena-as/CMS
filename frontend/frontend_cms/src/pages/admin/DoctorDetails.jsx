
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getDoctorProfile,
  updateDoctorProfile,
  deleteDoctorProfile,
} from "../../services/adminService";
import { getDepartments } from "../../services/departmentService";

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);      // overview
  const [formData, setFormData] = useState({});    // edit form
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchDoctor();
    fetchDepartments();
  }, []);

  const fetchDoctor = async () => {
    try {
      const res = await getDoctorProfile(id);
      setDoctor(res.data);
      setFormData(res.data);
      setPreview(res.data.photo); // ✅ backend image
      setLoading(false);
    } catch (err) {
      alert("Failed to load doctor profile");
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    const data = await getDepartments();
    setDepartments(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhotoFile(file);
    setPreview(URL.createObjectURL(file)); // preview only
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

      if (photoFile) {
        fd.append("photo", photoFile);
      }

      await updateDoctorProfile(id, fd);

      // ✅ refetch to sync overview
      await fetchDoctor();

      alert("Doctor profile updated successfully");
    } catch (err) {
      alert("Update failed");
    }
    setUpdating(false);
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await deleteDoctorProfile(id);
      alert("Doctor deleted");
      navigate("/admin/doctors");
    } catch (err) {
      alert("Delete failed");
    }
  };

  const getDepartmentName = (deptId) => {
    const dept = departments.find((d) => d.id === deptId);
    return dept ? dept.name : "-";
  };

  if (loading) return <p className="p-6">Loading doctor profile...</p>;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Doctor Profile</h1>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Delete Doctor
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ================= PROFILE OVERVIEW ================= */}
        <div className="bg-white rounded shadow p-6 space-y-3">
          <h2 className="text-lg font-semibold mb-2">Profile Overview</h2>

          <div className="flex justify-center mb-4">
             <img
               src={
                 preview
                   ? preview.startsWith("blob:")
                     ? preview
                     : `${import.meta.env.VITE_MEDIA_URL}${preview}`
                   : "/placeholder.png"
               }
               alt="Doctor"
              className="w-32 h-52 rounded-full object-cover border"
             /> 
          </div>

          <ProfileItem label="Email" value={doctor.user.email} />
          <ProfileItem label="Role" value={doctor.user.role} />
          <ProfileItem label="Active" value={doctor.user.is_active ? "Yes" : "No"} />

          <hr />

          <ProfileItem label="Name" value={doctor.name} />
          <ProfileItem label="Department" value={getDepartmentName(doctor.department)} />
          <ProfileItem label="Specialization" value={doctor.specialization} />
          <ProfileItem label="Qualification" value={doctor.qualification} />
          <ProfileItem label="Experience (Years)" value={doctor.experience_years} />
          <ProfileItem label="Phone" value={doctor.phone} />
          <ProfileItem label="Address" value={doctor.address} />
          <ProfileItem label="DOB" value={doctor.dob} />
          <ProfileItem label="Available" value={doctor.is_available ? "Yes" : "No"} />
        </div>

        {/* ================= EDIT FORM ================= */}
        <div className="bg-white rounded shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold mb-2">Edit Doctor Profile</h2>

          <InputField label="Name" name="name" value={formData.name || ""} onChange={handleChange} />

          <select
            name="department"
            value={formData.department || ""}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <InputField
            label="Specialization"
            name="specialization"
            value={formData.specialization || ""}
            onChange={handleChange}
          />

          <InputField
            label="Qualification"
            name="qualification"
            value={formData.qualification || ""}
            onChange={handleChange}
          />

          <InputField
            label="Experience (Years)"
            name="experience_years"
            type="number"
            value={formData.experience_years || 0}
            onChange={handleChange}
          />

          <InputField
            label="Phone"
            name="phone"
            value={formData.phone || ""}
            onChange={handleChange}
          />

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <textarea
              name="address"
              value={formData.address || ""}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <InputField
            label="Date of Birth"
            name="dob"
            type="date"
            value={formData.dob || ""}
            onChange={handleChange}
          />

          {/* PHOTO */}
          <div>
            <label className="block text-sm font-medium mb-1">Profile Photo</label>
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </div>

          <button
            onClick={handleUpdate}
            disabled={updating}
            className={`w-full py-2 rounded text-white ${
              updating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {updating ? "Updating..." : "Update Profile"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= REUSABLE ================= */

const ProfileItem = ({ label, value }) => (
  <div className="flex justify-between py-1 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value || "-"}</span>
  </div>
);

const InputField = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input {...props} className="w-full border rounded px-3 py-2" />
  </div>
);

export default DoctorDetails;

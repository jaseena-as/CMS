import { useEffect, useState } from "react";
import { getMyProfile } from "../services/adminService";
import { toast } from "react-toastify";
import { formatDateDMY } from "./utils"

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      toast.error("Failed to load profile");
    }
    setLoading(false);
  };

  if (loading) return <p className="p-6">Loading profile...</p>;
  if (!profile) return <p className="p-6">No profile found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">My Profile</h1>

      <div className="bg-white rounded shadow p-6 space-y-4">
        {/* PHOTO (if exists) */}
        {profile.photo && (
          <div className="flex justify-center">
            <img
              src={`${import.meta.env.VITE_MEDIA_URL}${profile.photo}`}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border"
            />
          </div>
        )}

        {/* COMMON FIELDS */}
        {profile.user && (
          <>
            <ProfileItem label="Email" value={profile.user.email} />
            <ProfileItem label="Role" value={profile.user.role} />
            <ProfileItem label="Active" value={profile.user.is_active ? "Yes" : "No"} />
          </>
        )}

        {/* ROLE SPECIFIC */}
        {"name" in profile && <ProfileItem label="Name" value={profile.name} />}
        {"phone" in profile && <ProfileItem label="Phone" value={profile.phone} />}
        {"address" in profile && <ProfileItem label="Address" value={profile.address} />}
        {"dob" in profile && <ProfileItem label="DOB" value={formatDateDMY(profile.dob)} />}
        {"age" in profile && <ProfileItem label="Age" value={profile.age} />}
        {"gender" in profile && <ProfileItem label="Gender" value={profile.gender} />}

        {/* DOCTOR ONLY */}
        {"specialization" in profile && (
          <ProfileItem label="Specialization" value={profile.specialization} />
        )}
        {"qualification" in profile && (
          <ProfileItem label="Qualification" value={profile.qualification} />
        )}
        {"experience_years" in profile && (
          <ProfileItem label="Experience" value={profile.experience_years} />
        )}

        {/* PATIENT ONLY */}
        {"blood_group" in profile && (
          <ProfileItem label="Blood Group" value={profile.blood_group} />
        )}
        {"emergency_contact" in profile && (
          <ProfileItem label="Emergency Contact" value={profile.emergency_contact} />
        )}
      </div>
    </div>
  );
};

export default MyProfile;

/* ================= REUSABLE ================= */

const ProfileItem = ({ label, value }) => (
  <div className="flex justify-between text-sm border-b pb-2">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value || "-"}</span>
  </div>
);

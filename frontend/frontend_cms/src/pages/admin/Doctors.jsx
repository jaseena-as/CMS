
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDoctorProfiles } from "../../services/adminService";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctorProfiles();
      setDoctors(res.data); // 👈 doctor profiles list
    } catch (err) {
      console.error(err);
    }finally {
         setLoading(false);
       }
  };

  if (loading) {
    return <p className="text-gray-500">Loading doctors...</p>;
   }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Doctors</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded shadow p-4"
          >
            <h2 className="font-semibold text-lg">
              { doc.name? doc.name : doc.user.email}
            </h2>

            <p className="text-sm text-gray-600">
              {doc.specialization || "No specialization"}
            </p>

            <p className="text-sm mt-1">
              Available:{" "}
              <span
                className={
                  doc.is_available ? "text-green-600" : "text-red-600"
                }
              >
                {doc.is_available ? "Yes" : "No"}
              </span>
            </p>

            <button
              onClick={() => navigate(`/admin/doctors/${doc.id}`)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;


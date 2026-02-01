import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPatients } from "../../services/adminService";
import { toast } from "react-toastify";



const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPatients(search);
  }, [search]);

  // useEffect(() => {
  //   fetchPatients();
  // }, []);

  const fetchPatients = async (search = "") => {
    try {
      const data = await getPatients(search);
      setPatients(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load patients");
    }
    setLoading(false);
  };

  if (loading) return <p className="p-6">Loading patients...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Patients</h1>

      <div className="mb-6">
      <div className="relative w-full sm:w-96">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search receptionist by name..."
          className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                    bg-white shadow-sm"
        />
        <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
      </div>
    </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white shadow rounded p-4 space-y-3"
          >
            

            <div className="text-center">
              <h2 className="font-semibold">{patient.name || "Unnamed"}</h2>
              <p className="text-sm text-gray-500">
                {patient.user?.email}
              </p>
            </div>

            <button
              onClick={() =>
                navigate(`/receptionist/patients/${patient.id}`)
              }
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patients;

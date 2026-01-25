import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllReceptionists } from "../../services/adminService";
import { toast } from "react-toastify";

const Receptionists = () => {
  const navigate = useNavigate();
  const [receptionists, setReceptionists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReceptionists();
  }, []);

  const fetchReceptionists = async () => {
    try {
      const res = await getAllReceptionists();
      setReceptionists(res.data.data); // ✅ IMPORTANT
    } catch (err) {
      toast.error("Failed to load receptionists");
    }
    setLoading(false);
  };

  if (loading) return <p className="p-6">Loading receptionists...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Receptionists</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {receptionists.length > 0 ? (
          receptionists.map((r) => (
            <div
              key={r.id}
              className="bg-white shadow rounded p-4 space-y-2"
            >
              <p className="font-semibold">{r.name || "No Name"}</p>
              <p className="text-sm text-gray-500">{r.user.email}</p>
              <p className="text-sm">Phone: {r.phone}</p>

              <button
                onClick={() =>
                  navigate(`/admin/receptionists/${r.id}`)
                }
                className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-1 rounded"
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No receptionists found</p>
        )}
      </div>
    </div>
  );
};

export default Receptionists;

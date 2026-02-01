import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAllReceptionists } from "../../services/adminService";
import { toast } from "react-toastify";

const Receptionists = () => {
  const navigate = useNavigate();
  const [receptionists, setReceptionists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("")

  

  useEffect(() => {
  fetchReceptionists(search);
}, [search]);


  // const fetchReceptionists = async () => {
  //   try {
  //     const res = await getAllReceptionists();
  //     setReceptionists(res.data.data); // ✅ IMPORTANT
  //   } catch (err) {
  //     toast.error("Failed to load receptionists");
  //   }
  //   setLoading(false);
  // };

  const fetchReceptionists = async (search = "") => {
  try {
    const res = await getAllReceptionists(search);
    setReceptionists(res.data.data);
  } catch (err) {
    toast.error("Failed to load receptionists");
  } finally {
    setLoading(false);
  }
};


  if (loading) return <p className="p-6">Loading receptionists...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Receptionists</h1>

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

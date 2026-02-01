import { useEffect, useState } from "react";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../services/departmentService";
import { toast } from "react-toastify";

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);


  const [newDept, setNewDept] = useState({
    name: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    description: "",
  });

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
  const delay = setTimeout(() => {
    if (search.trim()) {
      fetchDepartmentsBySearch(search);
    } else {
      fetchDepartments(); // fallback to full list
      }
    }, 400); // debounce (modern UX)

    return () => clearTimeout(delay);
  }, [search]);


  const fetchDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchDepartmentsBySearch = async (value) => {
  try {
    setSearching(true);
    const data = await getDepartments({ search: value });
    setDepartments(data);
  } catch (err) {
    console.error(err);
  } finally {
    setSearching(false);
  }
};


  /* ================= CREATE ================= */
  const handleCreate = async () => {
    if (!newDept.name.trim()) return toast.info("Name is required");

    try {
      await createDepartment(newDept);
      setNewDept({ name: "", description: "" });
      fetchDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Create failed");
    }
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async (id) => {
    try {
      await updateDepartment(id, editData);
      setEditingId(null);
      fetchDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department?")) return;
    try {
      await deleteDepartment(id);
      setDepartments(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  if (loading) return <p className="p-6">Loading departments...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Departments</h1>
      {/* ================= SEARCH ================= */}
      {/* <div className="max-w-md">
        <div className="relative">
          <input
            type="text"
            placeholder="Search departments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <span className="absolute left-3 top-2.5 text-gray-400">
            🔍
          </span>
        </div>

        {searching && (
          <p className="text-sm text-gray-500 mt-1">Searching…</p>
        )}
      </div> */}
      
      {/* ================= SEARCH ================= */}
      <div className="flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search departments"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full rounded-xl border border-gray-200
              bg-white px-11 py-3 text-sm
              shadow-sm transition
              placeholder:text-gray-400
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
              focus:outline-none
            "
          />

          {/* search icon */}
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          {/* clear button */}
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {searching && (
          <span className="ml-4 text-sm text-gray-500 animate-pulse">
            Searching…
          </span>
        )}
      </div>



      {/* ================= ADD NEW ================= */}
      <div className="bg-white p-4 rounded shadow space-y-3 max-w-xl">
        <h2 className="font-semibold">Add Department</h2>

        <input
          type="text"
          placeholder="Department name"
          value={newDept.name}
          onChange={(e) =>
            setNewDept({ ...newDept, name: e.target.value })
          }
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          placeholder="Description"
          value={newDept.description}
          onChange={(e) =>
            setNewDept({ ...newDept, description: e.target.value })
          }
          className="w-full border rounded px-3 py-2"
        />

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Department
        </button>
      </div>

      {/* ================= LIST ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="bg-white rounded shadow p-4 space-y-2"
          >
            {editingId === dept.id ? (
              <>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                />

                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      description: e.target.value,
                    })
                  }
                  className="w-full border rounded px-3 py-2"
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(dept.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-300 px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-semibold">{dept.name}</h3>
                <p className="text-sm text-gray-600">
                  {dept.description || "-"}
                </p>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      setEditingId(dept.id);
                      setEditData({
                        name: dept.name,
                        description: dept.description || "",
                      });
                    }}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(dept.id)}
                    className="text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Department;

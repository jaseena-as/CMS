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

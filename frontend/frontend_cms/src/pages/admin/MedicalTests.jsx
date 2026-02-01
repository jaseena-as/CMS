import { useEffect, useState } from "react";
import {
  getMedicalTests,
  createMedicalTest,
  updateMedicalTest,
  deleteMedicalTest,
} from "../../services/medicalTestService";
import { toast } from "react-toastify";

const MedicalTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);


  const [newTest, setNewTest] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    price: "",
  });

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchTests();
  }, []);

  useEffect(() => {
  const delay = setTimeout(() => {
    if (search.trim()) {
      fetchTestsBySearch(search);
    } else {
      fetchTests();
    }
  }, 400);

  return () => clearTimeout(delay);
}, [search]);


  const fetchTests = async () => {
    try {
      const data = await getMedicalTests();
      setTests(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchTestsBySearch = async (value) => {
  try {
    setSearching(true);
    const data = await getMedicalTests({ search: value });
    setTests(data);
  } catch (err) {
    console.error(err);
  } finally {
    setSearching(false);
  }
};


  /* ================= CREATE ================= */
  const handleCreate = async () => {
    if (!newTest.name.trim()) return toast.info("Name is required");

    try {
      await createMedicalTest({
        ...newTest,
        price: Number(newTest.price),
      });
      setNewTest({ name: "", description: "", price: "" });
      fetchTests();
    } catch (err) {
      console.error(err);
      toast.error("Create failed");
    }
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async (id) => {
    try {
      await updateMedicalTest(id, {
        ...editData,
        price: Number(editData.price),
      });
      setEditingId(null);
      fetchTests();
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medical test?")) return;
    try {
      await deleteMedicalTest(id);
      setTests(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  if (loading) return <p className="p-6">Loading medical tests...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Medical Tests</h1>
      {/* ================= SEARCH ================= */}
<div className="flex items-center justify-between">
  <div className="relative w-full max-w-md">
    <input
      type="text"
      placeholder="Search medical tests"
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
        <h2 className="font-semibold">Add Medical Test</h2>

        <input
          type="text"
          placeholder="Test name"
          value={newTest.name}
          onChange={(e) =>
            setNewTest({ ...newTest, name: e.target.value })
          }
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          placeholder="Description"
          value={newTest.description}
          onChange={(e) =>
            setNewTest({ ...newTest, description: e.target.value })
          }
          className="w-full border rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Price"
          value={newTest.price}
          onChange={(e) =>
            setNewTest({ ...newTest, price: e.target.value })
          }
          className="w-full border rounded px-3 py-2"
        />

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Medical Test
        </button>
      </div>

      {/* ================= LIST ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tests.map((test) => (
          <div
            key={test.id}
            className="bg-white rounded shadow p-4 space-y-2"
          >
            {editingId === test.id ? (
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

                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      price: e.target.value,
                    })
                  }
                  className="w-full border rounded px-3 py-2"
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(test.id)}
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
                <h3 className="font-semibold">{test.name}</h3>
                <p className="text-sm text-gray-600">
                  {test.description || "-"}
                </p>
                <p className="font-medium">₹ {test.price}</p>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      setEditingId(test.id);
                      setEditData({
                        name: test.name,
                        description: test.description || "",
                        price: test.price,
                      });
                    }}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(test.id)}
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

export default MedicalTests;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMedicines, createMedicine, deleteMedicine } from "../../services/adminService";

const Medicines = () => {
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  

  // add form
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [variants, setVariants] = useState([
    { dosage: "", price: "", stock_quantity: "" }
  ]);

  useEffect(() => {
    fetchMedicines();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) {
        fetchMedicinesBySearch(search);
      } else {
        fetchMedicines();
      }
    }, 400);

     return () => clearTimeout(delay);
}, [search]);

  const fetchMedicines = async () => {
    const res = await getMedicines();
    setMedicines(res.data || []);
    setLoading(false);
  };

  const fetchMedicinesBySearch = async (value) => {
    try {
      setSearching(true);
      const res = await getMedicines({ search: value });
      setMedicines(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setSearching(false);
    }
  };

  const addVariant = () => {
    setVariants([...variants, { dosage: "", price: "", stock_quantity: "" }]);
  };

  const updateVariant = (i, field, value) => {
    const copy = [...variants];
    copy[i][field] = value;
    setVariants(copy);
  };

  const removeVariant = (i) => {
    setVariants(variants.filter((_, idx) => idx !== i));
  };

  const handleCreate = async () => {
    if (!name || variants.length === 0) {
      toast.info("Medicine name and at least one variant required");
      return;
    }

    await createMedicine({
      name,
      description,
      variants,
    });

    setName("");
    setDescription("");
    setVariants([{ dosage: "", price: "", stock_quantity: "" }]);
    fetchMedicines();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medicine?")) return;
    await deleteMedicine(id);
    fetchMedicines();
  };

  if (loading) return <p className="p-6">Loading medicines...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Medicines</h1>

      {/* ================= SEARCH ================= */}
<div className="flex items-center justify-between">
  <div className="relative w-full max-w-md">
    <input
      type="text"
      placeholder="Search medicines"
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

      {/* ADD MEDICINE */}
      <div className="bg-white p-4 rounded shadow space-y-4">
        <h2 className="font-semibold">Add Medicine</h2>

        <input
          placeholder="Medicine name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 w-full"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border px-3 py-2 w-full"
        />

        <h3 className="font-medium">Variants</h3>

        {variants.map((v, i) => (
          <div key={i} className="grid grid-cols-4 gap-2">
            <input
              placeholder="Dosage"
              value={v.dosage}
              onChange={(e) => updateVariant(i, "dosage", e.target.value)}
              className="border px-2 py-1"
            />
            <input
              placeholder="Price"
              type="number"
              value={v.price}
              onChange={(e) => updateVariant(i, "price", e.target.value)}
              className="border px-2 py-1"
            />
            <input
              placeholder="Stock"
              type="number"
              value={v.stock_quantity}
              onChange={(e) => updateVariant(i, "stock_quantity", e.target.value)}
              className="border px-2 py-1"
            />
            <button
              onClick={() => removeVariant(i)}
              className="text-red-600"
            >
              ✕
            </button>
          </div>
        ))}

        <button onClick={addVariant} className="text-blue-600 mr-2">
          + Add Variant
        </button>

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Medicine
        </button>
      </div>

      {/* MEDICINE LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {medicines.map((m) => (
          <div key={m.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{m.name}</h3>
            <p className="text-sm text-gray-500">{m.description}</p>

            <p className="text-sm mt-2">
              Variants: {m.variants.length}
            </p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate(`/receptionist/medicines/${m.id}`)}
                className="text-blue-600"
              >
                View / Edit
              </button>
              <button
                onClick={() => handleDelete(m.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Medicines;

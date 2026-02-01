import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMedicine, updateMedicine } from "../../services/adminService";
import { toast } from "react-toastify";

const MedicineDetails = () => {
  const { id } = useParams();
  const [medicine, setMedicine] = useState(null);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicine();
  }, []);

  const fetchMedicine = async () => {
    const res = await getMedicine(id);
    setMedicine(res.data);
    setVariants(res.data.variants || []);
    setLoading(false);
  };

  const updateVariant = (i, field, value) => {
    const copy = [...variants];
    copy[i][field] = value;
    setVariants(copy);
  };

  const addVariant = () => {
    setVariants([...variants, { dosage: "", price: "", stock_quantity: "" }]);
  };

  const handleUpdate = async () => {
    await updateMedicine(id, {
      name: medicine.name,
      description: medicine.description,
      variants: variants,
    });

    fetchMedicine();
    toast.success("Medicine updated");
  };

  if (loading) return <p className="p-6">Loading medicine...</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Edit Medicine</h1>

      <input
        value={medicine.name}
        onChange={(e) => setMedicine({ ...medicine, name: e.target.value })}
        className="border px-3 py-2 w-full"
      />

      <textarea
        value={medicine.description}
        onChange={(e) =>
          setMedicine({ ...medicine, description: e.target.value })
        }
        className="border px-3 py-2 w-full"
      />

      <h3 className="font-medium">Variants</h3>

      {variants.map((v, i) => (
        <div key={i} className="grid grid-cols-3 gap-2">
          <input
            value={v.dosage}
            onChange={(e) => updateVariant(i, "dosage", e.target.value)}
            className="border px-2 py-1"
          />
          <input
            type="number"
            value={v.price}
            onChange={(e) => updateVariant(i, "price", e.target.value)}
            className="border px-2 py-1"
          />
          <input
            type="number"
            value={v.stock_quantity}
            onChange={(e) =>
              updateVariant(i, "stock_quantity", e.target.value)
            }
            className="border px-2 py-1"
          />
        </div>
      ))}

      <button onClick={addVariant} className="text-blue-600 mr-4">
        + Add Variant
      </button>

      <button
        onClick={handleUpdate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update Medicine
      </button>
    </div>
  );
};

export default MedicineDetails;

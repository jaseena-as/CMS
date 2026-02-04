// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getMedicines,
//   getPrescription,
//   savePrescription,
//   updatePrescription,
//   getMedicalTests, // 🔹 fetch medical tests API
// } from "../../services/doctorService";
// import { toast } from "react-toastify";

// const DoctorPrescription = () => {
//   const { consultationId } = useParams();
//   const navigate = useNavigate();

//   const [medicines, setMedicines] = useState([]);
//   const [medicalTests, setMedicalTests] = useState([]);
//   const [items, setItems] = useState([
//     { medicine: "", medicine_variant: "", duration: "", instructions: "", medical_test: "" },
//   ]);
//   const [loading, setLoading] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);

//   useEffect(() => {
//     if (!consultationId) return;

//     fetchMedicines();
//     fetchMedicalTests();
//     fetchPrescription();
//   }, [consultationId]);

//   const fetchMedicines = async () => {
//     try {
//       const res = await getMedicines();
//       setMedicines(res.data.results || res.data.data || []);
//     } catch (err) {
//       console.error("Medicine fetch error", err);
//     }
//   };

//   const fetchMedicalTests = async () => {
//     try {
//       const res = await getMedicalTests();
//       setMedicalTests(res.data.results || res.data.data || []);
//     } catch (err) {
//       console.error("Medical test fetch error", err);
//     }
//   };

//   const fetchPrescription = async () => {
//     try {
//       const res = await getPrescription(consultationId);
//       if (res.data?.data?.items?.length) {
//         setItems(
//           res.data.data.items.map((item) => ({
//             medicine: item.medicine || "",
//             medicine_variant: item.medicine_variant || "",
//             duration: item.duration || "",
//             instructions: item.instructions || "",
//             medical_test: item.medical_test || "",
//             id: item.id, // 🔹 track item id for update
//           }))
//         );
//         setIsEdit(true);
//       }
//     } catch {
//       // No prescription exists yet → ignore
//     }
//   };

//   const handleChange = (index, field, value) => {
//     const updated = [...items];
//     updated[index][field] = value;

//     // Reset variant if medicine changes
//     if (field === "medicine"){
//         updated[index].medicine_variant = "";
//     } 

//     setItems(updated);
//   };

//   const addRow = () => {
//     setItems([
//       ...items,
//       { medicine: "", medicine_variant: "", duration: "", instructions: "", medical_test: "" },
//     ]);
//   };

//   const removeRow = (index) => setItems(items.filter((_, i) => i !== index));

//   const handleSubmit = async () => {
//     setLoading(true);
//     try {
//       if (isEdit) {
//         await updatePrescription(consultationId, { items });
//         toast.success("Prescription updated successfully! Billing Submitted!");
//       } else {
//         await savePrescription(consultationId, { items });
//         toast.success("Prescription saved successfully! Billing Submitted!");
//       }

      
//       navigate('/doctor/consultations/',{ replace: true});
//     } catch (err) {
//       console.error("Save/Update error", err);
//       const message = err.response?.data?.detail || "Failed to save prescription";
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//         {isEdit ? "Edit Prescription" : "Prescription"}
//       </h2>

//       <div className="space-y-4">
//         {items.map((item, index) => {
//           const selectedMedicine = medicines.find((m) => m.id === Number(item.medicine));

//           return (
//             <div
//               key={index}
//               className="grid grid-cols-1 md:grid-cols-6 gap-4 bg-white p-4 rounded-lg shadow"
//             >
//               {/* MEDICINE */}
//               <select
//                 className="border rounded px-3 py-2"
//                 value={item.medicine}
//                 onChange={(e) => handleChange(index, "medicine", e.target.value)}
//               >
//                 <option value="">Select medicine</option>
//                 {medicines.map((m) => (
//                   <option key={m.id} value={m.id}>{m.name}</option>
//                 ))}
//               </select>

//               {/* VARIANT */}
//               <select
//                 className="border rounded px-3 py-2"
//                 value={item.medicine_variant}
//                 disabled={!item.medicine}
//                 onChange={(e) => handleChange(index, "medicine_variant", e.target.value)}
//               >
//                 <option value="">Select variant</option>
//                 {selectedMedicine?.variants?.map((v) => (
//                   <option key={v.id} value={v.id}>{v.dosage} - ₹{v.price}</option>
//                 ))}
//               </select>

//               {/* DURATION */}
//               <input
//                 type="text"
//                 placeholder="Duration"
//                 className="border rounded px-3 py-2"
//                 value={item.duration}
//                 onChange={(e) => handleChange(index, "duration", e.target.value)}
//               />

//               {/* INSTRUCTIONS */}
//               <input
//                 type="text"
//                 placeholder="Instructions"
//                 className="border rounded px-3 py-2"
//                 value={item.instructions}
//                 onChange={(e) => handleChange(index, "instructions", e.target.value)}
//               />

//               {/* MEDICAL TEST */}
//               <select
//                 className="border rounded px-3 py-2"
//                 value={item.medical_test}
//                 onChange={(e) => handleChange(index, "medical_test", e.target.value)}
//               >
//                 <option value="">Select medical test</option>
//                 {medicalTests.map((t) => (
//                   <option key={t.id} value={t.id}>{t.name}</option>
//                 ))}
//               </select>

//               {items.length > 1 && (
//                 <button
//                   onClick={() => removeRow(index)}
//                   className="text-red-500 text-sm mt-2"
//                 >
//                   Remove
//                 </button>
//               )}
//             </div>
//           );
//         })}
//       </div>

//       <div className="mt-6 flex gap-4">
//         <button onClick={addRow} className="px-4 py-2 bg-blue-100 text-blue-700 rounded">
//           + Add Medicine
//         </button>

//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           {loading ? "Saving..." : isEdit ? "Update Prescription" : "Save Prescription"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DoctorPrescription;




import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getMedicines,
  getPrescription,
  savePrescription,
  updatePrescription,
  getMedicalTests,
} from "../../services/doctorService";
import { toast } from "react-toastify";

const DoctorPrescription = () => {
  const { consultationId } = useParams();
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [medicalTests, setMedicalTests] = useState([]);
  const [items, setItems] = useState([
    { medicine: "", medicine_variant: "", duration: "", instructions: "", medical_test: "" },
  ]);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (!consultationId) return;
    fetchMedicines();
    fetchMedicalTests();
    fetchPrescription();
  }, [consultationId]);

  const fetchMedicines = async () => {
    try {
      const res = await getMedicines();
      setMedicines(res.data.results || res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMedicalTests = async () => {
    try {
      const res = await getMedicalTests();
      setMedicalTests(res.data.results || res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPrescription = async () => {
    try {
      const res = await getPrescription(consultationId);
      if (res.data?.data?.items?.length) {
        setItems(
          res.data.data.items.map((item) => ({
            medicine: item.medicine || "",
            medicine_variant: item.medicine_variant || "",
            duration: item.duration || "",
            instructions: item.instructions || "",
            medical_test: item.medical_test || "",
            id: item.id,
          }))
        );
        setIsEdit(true);
      }
    } catch {}
  };

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    if (field === "medicine") updated[index].medicine_variant = "";
    setItems(updated);
  };

  const addRow = () => {
    setItems([
      ...items,
      { medicine: "", medicine_variant: "", duration: "", instructions: "", medical_test: "" },
    ]);
  };

  const removeRow = (index) => setItems(items.filter((_, i) => i !== index));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (isEdit) {
        await updatePrescription(consultationId, { items });
        toast.success("Prescription updated successfully! Billing submitted.");
      } else {
        await savePrescription(consultationId, { items });
        toast.success("Prescription saved successfully! Billing submitted.");
      }
      navigate("/doctor/consultations/", { replace: true });
    } catch (err) {
      toast.error("Failed to save prescription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
          <h2 className="text-2xl font-semibold text-slate-800">
            {isEdit ? "Edit Prescription" : "Create Prescription"}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Add medicines, tests, and instructions for the patient
          </p>
        </div>

        <div className="space-y-5">
          {items.map((item, index) => {
            const selectedMedicine = medicines.find(
              (m) => m.id === Number(item.medicine)
            );

            return (
              <div
                key={index}
                className="bg-white rounded-xl border shadow-sm p-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                  <select
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    value={item.medicine}
                    onChange={(e) =>
                      handleChange(index, "medicine", e.target.value)
                    }
                  >
                    <option value="">Select Medicine</option>
                    {medicines.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>

                  <select
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                    value={item.medicine_variant}
                    disabled={!item.medicine}
                    onChange={(e) =>
                      handleChange(index, "medicine_variant", e.target.value)
                    }
                  >
                    <option value="">Select Variant</option>
                    {selectedMedicine?.variants?.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.dosage} – ₹{v.price}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    placeholder="Duration"
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    value={item.duration}
                    onChange={(e) =>
                      handleChange(index, "duration", e.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Instructions"
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    value={item.instructions}
                    onChange={(e) =>
                      handleChange(index, "instructions", e.target.value)
                    }
                  />

                  <select
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    value={item.medical_test}
                    onChange={(e) =>
                      handleChange(index, "medical_test", e.target.value)
                    }
                  >
                    <option value="">Select Test</option>
                    {medicalTests.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>

                  {items.length > 1 && (
                    <button
                      onClick={() => removeRow(index)}
                      className="text-red-500 text-sm hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <button
            onClick={addRow}
            className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            + Add Medicine
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : isEdit
              ? "Update Prescription"
              : "Save Prescription"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorPrescription;

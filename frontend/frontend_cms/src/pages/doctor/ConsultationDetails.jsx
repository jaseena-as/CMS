// // // import { useEffect, useState } from "react";
// // // import { useParams, useNavigate } from "react-router-dom";
// // // import {
// // //   getConsultation,
// // //   updateConsultation,
// // //   getPrescription,
// // // } from "../../services/doctorService";

// // // const ConsultationDetails = () => {
// // //   const { consultationId } = useParams();
// // //   const navigate = useNavigate();

// // //   const [consultation, setConsultation] = useState(null);
// // //   const [prescription, setPrescription] = useState(null);

// // //   const [form, setForm] = useState({
// // //     symptoms: "",
// // //     diagnosis: "",
// // //     notes: "",
// // //   });

// // //   const [loading, setLoading] = useState(true);
// // //   const [isEdit, setIsEdit] = useState(false);
// // //   const [saving, setSaving] = useState(false);

// // //   useEffect(() => {
// // //     if (consultationId) {
// // //       fetchConsultation();
// // //       fetchPrescription();
// // //     }
// // //   }, [consultationId]);

// // //   const fetchConsultation = async () => {
// // //     try {
// // //       const res = await getConsultation(consultationId);
// // //       const data = res.data;
// // //       setConsultation(data);
// // //       setForm({
// // //         symptoms: data?.symptoms || "",
// // //         diagnosis: data?.diagnosis || "",
// // //         notes: data?.notes || "",
// // //       });
// // //     } catch (err) {
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const fetchPrescription = async () => {
// // //     try {
// // //       const res = await getPrescription(consultationId);
// // //       setPrescription(res.data?.data || null);
// // //     } catch {
// // //       setPrescription(null);
// // //     }
// // //   };

// // //   const handleUpdate = async () => {
// // //     setSaving(true);
// // //     try {
// // //       await updateConsultation(consultationId, form);
// // //       await fetchConsultation();
// // //       setIsEdit(false);
// // //       alert("Consultation updated successfully");
// // //     } catch {
// // //       alert("Update failed");
// // //     } finally {
// // //       setSaving(false);
// // //     }
// // //   };

// // //   if (loading) return <div className="p-6">Loading...</div>;

// // //   return (
// // //     <div className="p-6 bg-gray-50 min-h-screen space-y-8">

// // //       {/* ================= CONSULTATION DETAILS ================= */}
// // //       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
// // //         <div className="border-b px-6 py-4 flex justify-between items-center">
// // //           <h2 className="text-xl font-semibold">Consultation Details</h2>

// // //           {!isEdit && (
// // //             <button
// // //               onClick={() => setIsEdit(true)}
// // //               className="bg-blue-600 text-white px-4 py-2 rounded"
// // //             >
// // //               Update
// // //             </button>
// // //           )}
// // //         </div>

// // //         <div className="p-6 space-y-6">
// // //           {["symptoms", "diagnosis", "notes"].map((field) => (
// // //             <div key={field}>
// // //               <label className="text-sm font-semibold capitalize text-gray-600">
// // //                 {field}
// // //               </label>

// // //               {isEdit ? (
// // //                 <textarea
// // //                   className="w-full mt-2 border rounded p-3"
// // //                   rows={3}
// // //                   value={form[field]}
// // //                   onChange={(e) =>
// // //                     setForm({ ...form, [field]: e.target.value })
// // //                   }
// // //                 />
// // //               ) : (
// // //                 <div className="bg-gray-50 border rounded p-4 mt-2">
// // //                   {consultation?.[field] || "—"}
// // //                 </div>
// // //               )}
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {isEdit && (
// // //           <div className="border-t px-6 py-4 flex justify-end gap-3">
// // //             <button
// // //               onClick={() => setIsEdit(false)}
// // //               className="border px-4 py-2 rounded"
// // //             >
// // //               Cancel
// // //             </button>

// // //             <button
// // //               onClick={handleUpdate}
// // //               disabled={saving}
// // //               className="bg-blue-600 text-white px-5 py-2 rounded"
// // //             >
// // //               {saving ? "Saving..." : "Save"}
// // //             </button>
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* ================= PRESCRIPTION DETAILS ================= */}
// // //       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
// // //         <div className="border-b px-6 py-4 flex justify-between items-center">
// // //           <h2 className="text-xl font-semibold">Prescription</h2>

// // //           {prescription ? (
// // //             <button
// // //               onClick={() =>
// // //                 navigate(`/doctor/prescription/${consultationId}`)
// // //               }
// // //               className="bg-blue-600 text-white px-4 py-2 rounded"
// // //             >
// // //               Update Prescription
// // //             </button>
// // //           ) : (
// // //             <button
// // //               onClick={() =>
// // //                 navigate(`/doctor/prescription/${consultationId}`)
// // //               }
// // //               className="bg-green-600 text-white px-4 py-2 rounded"
// // //             >
// // //               Add Prescription
// // //             </button>
// // //           )}
// // //         </div>

// // //         <div className="p-6">
// // //           {!prescription ? (
// // //             <p className="text-gray-500 text-center">
// // //               No prescription added yet
// // //             </p>
// // //           ) : (
// // //             <div className="space-y-4">
// // //               {prescription.items.map((item, index) => (
// // //                 <div
// // //                   key={index}
// // //                   className="border rounded-lg p-4 bg-gray-50"
// // //                 >
// // //                   <div className="font-semibold text-gray-800">
// // //                     {item.medicine}
// // //                   </div>

// // //                   <div className="text-sm text-gray-600 mt-1">
// // //                     Variant: {item.medicine_name}
// // //                   </div>

// // //                   <div className="text-sm text-gray-600">
// // //                     Duration: {item.duration}
// // //                   </div>

// // //                   {item.instructions && (
// // //                     <div className="text-sm text-gray-600">
// // //                       Instructions: {item.instructions}
// // //                     </div>
// // //                   )}

// // //                   {item.medical_test_name && (
// // //                     <div className="text-sm text-gray-600">
// // //                       Test: {item.medical_test_name}
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ConsultationDetails;




// // import { useEffect, useState } from "react";
// // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // import {
// //   getConsultation,
// //   updateConsultation,
// //   getPrescription,
// // } from "../../services/doctorService";
// // import DoctorPrescriptionForm from "./DoctorPrescriptionForm"; // import the form

// // const ConsultationDetails = () => {
// //   const { consultationId } = useParams();
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const [consultation, setConsultation] = useState(null);
// //   const [prescription, setPrescription] = useState(null);

// //   const [form, setForm] = useState({
// //     symptoms: "",
// //     diagnosis: "",
// //     notes: "",
// //   });

// //   const [loading, setLoading] = useState(true);
// //   const [isEdit, setIsEdit] = useState(false);
// //   const [saving, setSaving] = useState(false);

// //   // toggle for showing inline prescription form
// //   const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);

// //   useEffect(() => {
// //     if (consultationId) {
// //       fetchConsultation();
// //       fetchPrescription();
// //     }
// //   }, [consultationId, location.pathname]);

// //   const fetchConsultation = async () => {
// //     try {
// //       const res = await getConsultation(consultationId);
// //       const data = res.data;
// //       setConsultation(data);
// //       setForm({
// //         symptoms: data?.symptoms || "",
// //         diagnosis: data?.diagnosis || "",
// //         notes: data?.notes || "",
// //       });
// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchPrescription = async () => {
// //     try {
// //       const res = await getPrescription(consultationId);
// //       setPrescription(res.data?.data || null);
// //     } catch {
// //       setPrescription(null);
// //     }
// //   };

// //   const handleUpdate = async () => {
// //     setSaving(true);
// //     try {
// //       await updateConsultation(consultationId, form);
// //       await fetchConsultation();
// //       setIsEdit(false);
// //       alert("Consultation updated successfully");
// //     } catch {
// //       alert("Update failed");
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   if (loading) return <div className="p-6">Loading...</div>;

// //   return (
// //     <div className="p-6 bg-gray-50 min-h-screen space-y-8">

// //       {/* ================= CONSULTATION DETAILS ================= */}
// //       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
// //         <div className="border-b px-6 py-4 flex justify-between items-center">
// //           <h2 className="text-xl font-semibold">Consultation Details</h2>

// //           {!isEdit && (
// //             <button
// //               onClick={() => setIsEdit(true)}
// //               className="bg-blue-600 text-white px-4 py-2 rounded"
// //             >
// //               Update
// //             </button>
// //           )}
// //         </div>

// //         <div className="p-6 space-y-6">
// //           {["symptoms", "diagnosis", "notes"].map((field) => (
// //             <div key={field}>
// //               <label className="text-sm font-semibold capitalize text-gray-600">
// //                 {field}
// //               </label>

// //               {isEdit ? (
// //                 <textarea
// //                   className="w-full mt-2 border rounded p-3"
// //                   rows={3}
// //                   value={form[field]}
// //                   onChange={(e) =>
// //                     setForm({ ...form, [field]: e.target.value })
// //                   }
// //                 />
// //               ) : (
// //                 <div className="bg-gray-50 border rounded p-4 mt-2">
// //                   {consultation?.[field] || "—"}
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>

// //         {isEdit && (
// //           <div className="border-t px-6 py-4 flex justify-end gap-3">
// //             <button
// //               onClick={() => setIsEdit(false)}
// //               className="border px-4 py-2 rounded"
// //             >
// //               Cancel
// //             </button>

// //             <button
// //               onClick={handleUpdate}
// //               disabled={saving}
// //               className="bg-blue-600 text-white px-5 py-2 rounded"
// //             >
// //               {saving ? "Saving..." : "Save"}
// //             </button>
// //           </div>
// //         )}
// //       </div>

// //       {/* ================= PRESCRIPTION DETAILS ================= */}
// //       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
// //         <div className="border-b px-6 py-4 flex justify-between items-center">
// //           <h2 className="text-xl font-semibold">Prescription</h2>

// //           <button
// //             onClick={() => navigate(`/doctor/consultations/${consultationId}/prescription`)}
// //             className={`px-4 py-2 rounded ${
// //               prescription ? "bg-blue-600 text-white" : "bg-green-600 text-white"
// //             }`}
// //           >
// //             {prescription ? "Update Prescription" : "Add Prescription"}
// //           </button>
// //         </div>

// //         <div className="p-6">
// //           {!prescription ? (
// //             <p className="text-gray-500 text-center">
// //               No prescription added yet
// //             </p>
// //           ) : (
// //             <div className="space-y-4">
// //               {prescription.items.map((item, index) => (
// //                 <div
// //                   key={index}
// //                   className="border rounded-lg p-4 bg-gray-50"
// //                 >
// //                   <div className="font-semibold text-gray-800">
// //                     {item.medicine}
// //                   </div>

// //                   <div className="text-sm text-gray-600 mt-1">
// //                     Variant: {item.medicine_name}
// //                   </div>

// //                   <div className="text-sm text-gray-600">
// //                     Duration: {item.duration}
// //                   </div>

// //                   {item.instructions && (
// //                     <div className="text-sm text-gray-600">
// //                       Instructions: {item.instructions}
// //                     </div>
// //                   )}

// //                   {item.medical_test_name && (
// //                     <div className="text-sm text-gray-600">
// //                       Test: {item.medical_test_name}
// //                     </div>
// //                   )}
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>

// //         {/* ================= INLINE DOCTOR PRESCRIPTION FORM ================= */}
// //         {/* {showPrescriptionForm && (
// //           <div className="mt-6 border-t pt-6">
// //             <DoctorPrescriptionForm
// //               consultationId={consultationId}
// //               inline={true} // use compact style
// //               onSuccess={() => {
// //                 fetchPrescription();        // refresh displayed prescription
// //                 setShowPrescriptionForm(false); // hide form
// //               }}
// //             />
// //           </div>
// //         )} */}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ConsultationDetails;



// import { useEffect, useState } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import {
//   getConsultation,
//   updateConsultation,
//   getPrescription,
//   getBilling,          // 🔹 NEW
//   updateBilling        // 🔹 NEW
// } from "../../services/doctorService";
// import { toast } from "react-toastify";

// const ConsultationDetails = () => {
//   const { consultationId } = useParams();
//   const { appointmentId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [consultation, setConsultation] = useState(null);
//   const [prescription, setPrescription] = useState(null);

//   // 🔹 BILLING STATE (NEW)
//   const [billing, setBilling] = useState(null);
//   const [showBillingEdit, setShowBillingEdit] = useState(false);
//   const [consultationFee, setConsultationFee] = useState("");

//   const [form, setForm] = useState({
//     symptoms: "",
//     diagnosis: "",
//     notes: "",
//   });

//   const [loading, setLoading] = useState(true);
//   const [isEdit, setIsEdit] = useState(false);
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (appointmentId) {
//       fetchConsultation();
//       // fetchPrescription();
//       // fetchBilling(); // 🔹 NEW
//     }
//   }, [consultationId, location.pathname]);

//   const fetchConsultation = async () => {
//     try {
//       const res = await getConsultation(consultationId);
//       const data = res.data;
//       setConsultation(data);
//       setForm({
//         symptoms: data?.symptoms || "",
//         diagnosis: data?.diagnosis || "",
//         notes: data?.notes || "",
//       });
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const fetchPrescription = async () => {
//   //   try {
//   //     const res = await getPrescription(consultationId);
//   //     setPrescription(res.data?.data || null);
//   //   } catch {
//   //     setPrescription(null);
//   //   }
//   // };

//   // 🔹 FETCH BILLING (NEW)
//   // const fetchBilling = async () => {
//   //   try {
//   //     const res = await getBilling(consultationId);
//   //     setBilling(res.data.data);
//   //     setConsultationFee(res.data?.consultation_fee || "");
//   //   } catch {
//   //     setBilling(null);
//   //   }
//   // };

//   const handleUpdate = async () => {
//     setSaving(true);
//     try {
//       await updateConsultation(consultationId, form);
//       await fetchConsultation();
//       setIsEdit(false);
//       toast.success("Consultation updated successfully");
//     } catch {
//       toast.error("Update failed");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // 🔹 UPDATE BILLING HANDLER (NEW)
//   // const handleBillingUpdate = async () => {
//   //   try {
//   //     await updateBilling(consultationId, {
//   //       consultation_fee: consultationFee,
//   //     });
//   //     await fetchBilling();
//   //     setShowBillingEdit(false);
//   //     toast.success("Billing updated successfully");
//   //   } catch {
//   //     toast.error("Billing update failed");
//   //   }
//   // };

//   if (loading) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-8">

//       {/* ================= PATIENT DETAILS ================= */}
//       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
//         <div className="border-b px-6 py-4">
//           <h2 className="text-xl font-semibold">Patient Details</h2>
//         </div>

//         <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <p className="text-sm text-gray-500">Patient Name</p>
//             <p className="font-semibold text-gray-800">
//               {consultation?.patient?.name || "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">Gender</p>
//             <p className="font-semibold text-gray-800">
//               {consultation?.patient?.gender || "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">Age</p>
//             <p className="font-semibold text-gray-800">
//               {consultation?.patient?.age || "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">Phone</p>
//             <p className="font-semibold text-gray-800">
//               {consultation?.patient?.phone || "—"}
//             </p>
//           </div>
//         </div>
//       </div>


//       {/* ================= CONSULTATION DETAILS ================= */}
//       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
//         <div className="border-b px-6 py-4 flex justify-between items-center">
//           <h2 className="text-xl font-semibold">Consultation Details</h2>

//           {!isEdit && (
//             <button
//               onClick={() => setIsEdit(true)}
//               className="bg-blue-600 text-white px-4 py-2 rounded"
//             >
//               Update
//             </button>
//           )}
//         </div>

//         <div className="p-6 space-y-6">
//           {["symptoms", "diagnosis", "notes"].map((field) => (
//             <div key={field}>
//               <label className="text-sm font-semibold capitalize text-gray-600">
//                 {field}
//               </label>

//               {isEdit ? (
//                 <textarea
//                   className="w-full mt-2 border rounded p-3"
//                   rows={3}
//                   value={form[field]}
//                   onChange={(e) =>
//                     setForm({ ...form, [field]: e.target.value })
//                   }
//                 />
//               ) : (
//                 <div className="bg-gray-50 border rounded p-4 mt-2">
//                   {consultation?.[field] || "—"}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {isEdit && (
//           <div className="border-t px-6 py-4 flex justify-end gap-3">
//             <button
//               onClick={() => setIsEdit(false)}
//               className="border px-4 py-2 rounded"
//             >
//               Cancel
//             </button>

//             <button
//               onClick={handleUpdate}
//               disabled={saving}
//               className="bg-blue-600 text-white px-5 py-2 rounded"
//             >
//               {saving ? "Saving..." : "Save"}
//             </button>
//           </div>
//         )}
//       </div>

// {/*       

//        ================= PRESCRIPTION DETAILS =================
//        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
//         <div className="border-b px-6 py-4 flex justify-between items-center">
//           <h2 className="text-xl font-semibold">Prescription</h2>

//           <button
//             onClick={() =>
//               navigate(`/doctor/prescription/${consultationId}`)
//             }
            
//           >
//             View Prescription
//           </button>
//         </div> 

//        <div className="p-6">
//           {!prescription ? (
//             <p className="text-gray-500 text-center">
//               No prescription added yet
//             </p>
//           ) : (
//             <div className="space-y-4">
//               {prescription.items.map((item, index) => (
//                 <div
//                   key={index}
//                   className="border rounded-lg p-4 bg-gray-50"
//                 >
//                   <div className="font-semibold text-gray-800">
//                     {item.medicine}
//                   </div>

//                   <div className="text-sm text-gray-600 mt-1">
//                     Variant: {item.medicine_name}
//                   </div>

//                   <div className="text-sm text-gray-600">
//                     Duration: {item.duration}
//                   </div>

//                   {item.instructions && (
//                     <div className="text-sm text-gray-600">
//                       Instructions: {item.instructions}
//                     </div>
//                   )}

//                   {item.medical_test_name && (
//                     <div className="text-sm text-gray-600">
//                       Test: {item.medical_test_name}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div> 

//        ================= BILLING DETAILS (NEW) =================
//       <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
//         <div className="border-b px-6 py-4 flex justify-between items-center">
//           <h2 className="text-xl font-semibold">Billing</h2>

         
//         </div>

//         <div className="p-6 space-y-4">
//           {!billing ? (
//             <p className="text-gray-500 text-center">
//               Billing not created yet
//             </p>
//           ) : (
//             <>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="bg-gray-50 p-4 rounded">
//                   <p className="text-sm text-gray-500">Consultation Fee</p>
//                   <p className="font-semibold">₹ {billing.consultation_fee}</p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded">
//                   <p className="text-sm text-gray-500">Medicine Total</p>
//                   <p className="font-semibold">₹ {billing.medicine_charges}</p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded">
//                   <p className="text-sm text-gray-500">Test Total</p>
//                   <p className="font-semibold">₹ {billing.test_charges}</p>
//                 </div>

//                 <div className="bg-blue-50 p-4 rounded">
//                   <p className="text-sm text-gray-500">Total Amount</p>
//                   <p className="font-bold text-lg">
//                     ₹ {billing.total_amount}
//                   </p>
//                 </div>
//               </div> 

              
                  
//            </>
//           )}
//         </div>
      
      
//       </div>  */}
    
    
    
    
    
//     </div> 
//   );
// };

// export default ConsultationDetails;


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getConsultation,
  updateConsultation,
} from "../../services/doctorService";
import { toast } from "react-toastify";

const ConsultationDetails = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [consultation, setConsultation] = useState(null);
  const [form, setForm] = useState({
    symptoms: "",
    diagnosis: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (appointmentId) {
      fetchConsultation();
    }
  }, [appointmentId]); // ✅ NO location.pathname

  const fetchConsultation = async () => {
    try {
      const res = await getConsultation(appointmentId);
      const data = res.data;

      setConsultation(data);
      setForm({
        symptoms: data.symptoms || "",
        diagnosis: data.diagnosis || "",
        notes: data.notes || "",
      });
    } catch (err) {
      toast.error("Failed to load consultation");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await updateConsultation(appointmentId, form);
      await fetchConsultation();
      setIsEdit(false);
      toast.success("Consultation updated successfully");
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">

      {/* ================= PATIENT DETAILS ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-semibold">Patient Details</h2>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Info label="Patient Name" value={consultation?.patient?.name} />
          <Info label="Gender" value={consultation?.patient?.gender} />
          <Info label="Age" value={consultation?.patient?.age} />
          <Info label="Phone" value={consultation?.patient?.phone} />
        </div>
      </div>

      {/* ================= CONSULTATION DETAILS ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
        <div className="border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Consultation Details</h2>

          {!isEdit && (
            <button
              onClick={() => setIsEdit(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          )}
        </div>

        <div className="p-6 space-y-6">
          {["symptoms", "diagnosis", "notes"].map((field) => (
            <div key={field}>
              <label className="text-sm font-semibold capitalize text-gray-600">
                {field}
              </label>

              {isEdit ? (
                <textarea
                  className="w-full mt-2 border rounded p-3"
                  rows={3}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                />
              ) : (
                <div className="bg-gray-50 border rounded p-4 mt-2">
                  {consultation?.[field] || "—"}
                </div>
              )}
            </div>
          ))}
        </div>

        {isEdit && (
          <div className="border-t px-6 py-4 flex justify-end gap-3">
            <button
              onClick={() => setIsEdit(false)}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdate}
              disabled={saving}
              className="bg-blue-600 text-white px-5 py-2 rounded"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        )}

        <button
          onClick={() =>
            navigate(`/doctor/prescription/${consultation.id}`)
          }
          className="bg-indigo-600 text-white px-4 py-2 rounded m-8"
        >
          View Prescription
        </button>

      </div>
    </div>
    

  );
};

const Info = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold text-gray-800">{value || "—"}</p>
  </div>
);

export default ConsultationDetails;

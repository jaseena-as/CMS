// import { useEffect, useState } from "react";
// import {
//   getAllBillings,
//   updateBillingStatus,
// } from "../../services/adminService";

// const ReceptionistBilling = () => {
//   const [billings, setBillings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchBillings = async () => {
//     try {
//       setLoading(true);
//       const res = await getAllBillings();
//       setBillings(res); // expect array
//     } catch (err) {
//       console.error(err);
//       alert("Failed to load billings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBillings();
//   }, []);

//   const markAsPaid = async (consultationId) => {
//     if (!window.confirm("Mark this billing as PAID?")) return;

//     try {
//       await updateBillingStatus(consultationId, "PAID");
//       fetchBillings();
//     } catch (err) {
//       console.error(err);
//       alert(
//         err.response?.data?.message ||
//         "Unable to update billing status"
//       );
//     }
//   };

//   if (loading) return <p>Loading billings...</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-semibold mb-4">Billings</h2>

//       <div className="overflow-x-auto">
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-2">Patient</th>
//               <th className="border p-2">Doctor</th>
//               <th className="border p-2">Consultation Fee</th>
//               <th className="border p-2">Medicine</th>
//               <th className="border p-2">Tests</th>
//               <th className="border p-2">Total</th>
//               <th className="border p-2">Status</th>
//               <th className="border p-2">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {billings.length === 0 && (
//               <tr>
//                 <td colSpan="8" className="text-center p-4">
//                   No billings found
//                 </td>
//               </tr>
//             )}

//             {billings.map((bill) => (
//               <tr key={bill.id}>
//                 <td className="border p-2">{bill.patient_name}</td>
//                 <td className="border p-2">{bill.doctor_name}</td>
//                 <td className="border p-2">{bill.consultation_fee}</td>
//                 <td className="border p-2">{bill.medicine_charges}</td>
//                 <td className="border p-2">{bill.test_charges}</td>
//                 <td className="border p-2 font-semibold">
//                   {bill.total_amount}
//                 </td>
//                 <td className="border p-2">
//                   <span
//                     className={`px-2 py-1 rounded text-sm ${
//                       bill.status === "PAID"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {bill.status}
//                   </span>
//                 </td>
//                 <td className="border p-2">
//                   {bill.status === "PENDING" && (
//                     <button
//                       onClick={() =>
//                         markAsPaid(bill.consultation_id)
//                       }
//                       className="bg-green-600 text-white px-3 py-1 rounded"
//                     >
//                       Mark Paid
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ReceptionistBilling;


import { useEffect, useState } from "react";
import {
  getAllBillings,
  updateBillingStatus,
  deleteBilling, // ✅ assumed existing service
} from "../../services/adminService";
import { toast } from "react-toastify";

const ReceptionistBilling = () => {
  const [billings, setBillings] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);
  

  const fetchBillings = async (search = "") => {
    try {
      
      const res = await getAllBillings(search);
      setBillings(res);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load billings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillings();
  }, []);

  const markAsPaid = async (consultationId) => {
    if (!window.confirm("Mark this billing as PAID?")) return;
    try {
      await updateBillingStatus(consultationId, "PAID");
      fetchBillings();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update billing status");
    }
  };

  const handleDelete = async (consultationId) => {
    if (!window.confirm("Delete this billing record?")) return;
    try {
      await deleteBilling(consultationId);
      toast.success("Billing deleted successfully!");
      fetchBillings();
    } catch (err) {
      toast.error("Failed to delete billing");
    }
  };

  const handleSearch = (e) => {
  const value = e.target.value;
  setSearch(value);

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  const timeout = setTimeout(() => {
    fetchBillings(value);
  }, 400);

  setSearchTimeout(timeout);
};

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading billings...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Billing Management
        </h2>
        <p className="text-sm text-gray-500">
          View, verify and manage patient billings
        </p>
      </div>

        {/* Search */}
<div className="mb-4 flex justify-between items-center">
  <div className="relative w-full sm:w-96">
    <input
      type="text"
      value={search}
      onChange={handleSearch}
      placeholder="Search by patient, doctor or status..."
      className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
    <span className="absolute left-3 top-2.5 text-gray-400">
      🔍
    </span>
  </div>
</div>


      <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="p-4 text-left">Patient</th>
              <th className="p-4 text-left">Doctor</th>
              <th className="p-4 text-center">Consultation</th>
              <th className="p-4 text-center">Medicine</th>
              <th className="p-4 text-center">Tests</th>
              <th className="p-4 text-center">Total</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Created</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {billings.length === 0 && (
              <tr>
                <td colSpan="9" className="p-6 text-center text-gray-500">
                  No billings found
                </td>
              </tr>
            )}

            {billings.map((bill) => (
              <tr
                key={bill.id}
                className="hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">
                  {bill.patient_name}
                </td>
                <td className="p-4">
                  {bill.doctor_name}
                </td>
                <td className="p-4 text-center">
                  ₹{bill.consultation_fee}
                </td>
                <td className="p-4 text-center">
                  ₹{bill.medicine_charges}
                </td>
                <td className="p-4 text-center">
                  ₹{bill.test_charges}
                </td>
                <td className="p-4 text-center font-semibold">
                  ₹{bill.total_amount}
                </td>
                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      bill.status === "PAID"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {bill.status}
                  </span>
                </td>
                <td className="p-4 text-center text-gray-500">
                  {bill.created_at || "-"}
                </td>
                <td className="p-4 text-center space-x-2">
                  {bill.status === "PENDING" && (
                    <button
                      onClick={() =>
                        markAsPaid(bill.consultation_id)
                      }
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 mb-3 rounded-md text-xs"
                    >
                      Mark Paid
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(bill.consultation_id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReceptionistBilling;

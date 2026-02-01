// // import { useEffect, useState } from "react";
// // import { getPatientPrescriptions } from "../../services/patientService";

// // const PatientPrescriptions = () => {
// //   const [prescriptions, setPrescriptions] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     fetchPrescriptions();
// //   }, []);

// //   const fetchPrescriptions = async () => {
// //     try {
// //       const data = await getPatientPrescriptions();
// //       setPrescriptions(data.prescriptions);
// //     } catch (error) {
// //       console.error("Error fetching prescriptions", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <p>Loading prescriptions...</p>;

// //   return (
// //     <div>
// //       <h2>My Prescriptions</h2>

// //       {prescriptions.length === 0 ? (
// //         <p>No prescriptions found</p>
// //       ) : (
// //         prescriptions.map((pres) => (
// //           <div key={pres.prescription_id} style={{ border: "1px solid #ccc", marginBottom: 15, padding: 10 }}>
// //             <p><strong>Doctor:</strong> {pres.doctor_name}</p>
// //             <p><strong>Specialization:</strong> {pres.doctor_specialization}</p>
// //             <p><strong>Date:</strong> {pres.consultation_date}</p>
// //             <p><strong>Diagnosis:</strong> {pres.diagnosis}</p>
// //             <p><strong>Advice:</strong> {pres.advice}</p>

// //             <h4>Items</h4>
// //             <ul>
// //               {pres.items.map((item, index) => (
// //                 <li key={index}>
// //                   {item.medicine && (
// //                     <>
// //                       {item.medicine} ({item.dosage}) – {item.duration}
// //                     </>
// //                   )}
// //                   {item.test && <>Test: {item.test}</>}
// //                   {item.instructions && <> | {item.instructions}</>}
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>
// //         ))
// //       )}
// //     </div>
// //   );
// // };

// // export default PatientPrescriptions;



// import { useEffect, useState } from "react";
// import { getPatientPrescriptions } from "../../services/patientService";
// import {formatDateDMY} from "../utils";

// const PatientPrescriptions = () => {
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchPrescriptions();
//   }, []);

//   const fetchPrescriptions = async () => {
//     try {
//       const data = await getPatientPrescriptions();
//       setPrescriptions(data.prescriptions);
//     } catch (error) {
//       console.error("Error fetching prescriptions", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading)
//     return (
//       <div className="p-6 text-center text-gray-500">
//         Loading prescriptions...
//       </div>
//     );

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-2xl font-semibold mb-6 text-gray-800">
//         My Prescriptions
//       </h2>

//       {prescriptions.length === 0 ? (
//         <div className="bg-white shadow rounded-lg p-6 text-center text-gray-500">
//           No prescriptions found
//         </div>
//       ) : (
//         <div className="space-y-6">
//           {prescriptions.map((pres) => (
//             <div
//               key={pres.prescription_id}
//               className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
//             >
//               {/* Header */}
//               <div className="mb-4">
//                 <p className="text-lg font-semibold text-gray-700">
//                   Dr. {pres.doctor_name}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {pres.doctor_specialization} • {formatDateDMY(pres.consultation_date)}
//                 </p>
//               </div>

//               {/* Diagnosis */}
//               <div className="mb-3">
//                 <p className="font-medium text-gray-700">Diagnosis</p>
//                 <p className="text-gray-600">{pres.diagnosis}</p>
//               </div>

//               {/* Advice */}
//               {pres.advice && (
//                 <div className="mb-4">
//                   <p className="font-medium text-gray-700">Advice</p>
//                   <p className="text-gray-600">{pres.advice}</p>
//                 </div>
//               )}

//               {/* Items */}
//               <div>
//                 <p className="font-medium text-gray-700 mb-2">
//                   Prescribed Items
//                 </p>

//                 <ul className="space-y-2">
//                   {pres.items.map((item, index) => (
//                     <li
//                       key={index}
//                       className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-700"
//                     >
//                       {item.medicine && (
//                         <div>
//                           <span className="font-medium">
//                             {item.medicine}
//                           </span>{" "}
//                           ({item.dosage}) — {item.duration}
//                         </div>
//                       )}

//                       {item.test && (
//                         <div>
//                           <span className="font-medium">Test:</span>{" "}
//                           {item.test}
//                         </div>
//                       )}

//                       {item.instructions && (
//                         <div className="text-gray-500 mt-1">
//                           {item.instructions}
//                         </div>
//                       )}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default PatientPrescriptions;


import { useEffect, useState } from "react";
import { getPatientPrescriptions } from "../../services/patientService";
import { formatDateDMY } from "../utils";

const PatientPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // 🔹 search state

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const data = await getPatientPrescriptions();
      setPrescriptions(data.prescriptions);
    } catch (error) {
      console.error("Error fetching prescriptions", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 filter prescriptions based on search query
  const filteredPrescriptions = prescriptions.filter((pres) => {
    const query = search.toLowerCase();
    const doctorName = pres.doctor_name?.toLowerCase() || "";
    const specialization = pres.doctor_specialization?.toLowerCase() || "";
    const date = pres.consultation_date || "";

    return (
      doctorName.includes(query) ||
      specialization.includes(query) ||
      date.includes(query)
    );
  });

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">
        Loading prescriptions...
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        My Prescriptions
      </h2>

      {/* 🔍 Search input */}
      <div className="mb-6 flex justify-end">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by doctor, specialization, or date"
          className="w-full sm:w-80 px-4 py-2 border rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {filteredPrescriptions.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center text-gray-500">
          No prescriptions found
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPrescriptions.map((pres) => (
            <div
              key={pres.prescription_id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
            >
              {/* Header */}
              <div className="mb-4">
                <p className="text-lg font-semibold text-gray-700">
                  Dr. {pres.doctor_name}
                </p>
                <p className="text-sm text-gray-500">
                  {pres.doctor_specialization} • {formatDateDMY(pres.consultation_date)}
                </p>
              </div>

              {/* Diagnosis */}
              <div className="mb-3">
                <p className="font-medium text-gray-700">Diagnosis</p>
                <p className="text-gray-600">{pres.diagnosis}</p>
              </div>

              {/* Advice */}
              {pres.advice && (
                <div className="mb-4">
                  <p className="font-medium text-gray-700">Advice</p>
                  <p className="text-gray-600">{pres.advice}</p>
                </div>
              )}

              {/* Items */}
              <div>
                <p className="font-medium text-gray-700 mb-2">
                  Prescribed Items
                </p>

                <ul className="space-y-2">
                  {pres.items.map((item, index) => (
                    <li
                      key={index}
                      className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-700"
                    >
                      {item.medicine && (
                        <div>
                          <span className="font-medium">{item.medicine}</span>{" "}
                          ({item.dosage}) — {item.duration}
                        </div>
                      )}
                      {item.test && (
                        <div>
                          <span className="font-medium">Test:</span> {item.test}
                        </div>
                      )}
                      {item.instructions && (
                        <div className="text-gray-500 mt-1">{item.instructions}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientPrescriptions;

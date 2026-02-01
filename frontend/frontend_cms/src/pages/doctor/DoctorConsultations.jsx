// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   getConsultedAppointments,
//   getPrescription,
// } from "../../services/doctorService";

// const DoctorConsultations = () => {
//   const [consultations, setConsultations] = useState([]);
//   const [prescriptionMap, setPrescriptionMap] = useState({});
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchConsultedAppointments();
//   }, []);

//   const fetchConsultedAppointments = async () => {
//     try {
//       const res = await getConsultedAppointments();
//       const data = res.data.data || [];
//       setConsultations(data);

//       // 🔹 Check prescription existence per consultation
//       const map = {};
//       await Promise.all(
//         data.map(async (item) => {
//           try {
//             await getPrescription(item.id);
//             map[item.id] = true; // exists
//           } catch {
//             map[item.id] = false; // does not exist
//           }
//         })
//       );
//       setPrescriptionMap(map);
//     } catch (error) {
//       console.error("Error fetching consultations", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <p className="text-gray-500 text-lg">Loading consultations...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       {/* Header */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-semibold text-gray-800">
//           Consulted Appointments
//         </h1>
//         <p className="text-sm text-gray-500">
//           Appointments where consultation is already completed
//         </p>
//       </div>

//       {consultations.length === 0 ? (
//         <div className="bg-white rounded-lg shadow p-8 text-center">
//           <p className="text-gray-500 text-lg">
//             No consulted appointments found.
//           </p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto bg-white rounded-lg shadow">
//           <table className="min-w-full border border-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
//                   Patient
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
//                   Appointment Date
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
//                   Appointment time
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
//                   Status
//                 </th>
//                 <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">
//                   Actions
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-200">
//               {consultations.map((item) => {
//                 const hasPrescription = prescriptionMap[item.id];

//                 return (
//                   <tr key={item.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 text-sm text-gray-700">
//                       <div className="font-medium">
//                         {item.patient_name || "N/A"}
//                       </div>
//                       <div className="text-xs text-gray-500">
//                         {item.patient?.phone}
//                       </div>
//                     </td>

//                     <td className="px-6 py-4 text-sm text-gray-700">
//                       {item.appointment_date}
//                     </td>

//                     <td className="px-6 py-4 text-sm text-gray-700">
//                       {item.appointment_time}
//                     </td>

//                     <td className="px-6 py-4">
//                       <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
//                         Consulted
//                       </span>
//                     </td>

//                     <td className="px-6 py-4 text-center space-x-2">
//                       <td className="px-6 py-4 text-center">
//                         <button
//                           onClick={() =>
//                             navigate(`/doctor/consultation/${item.consultation_id}`)
//                           }
//                           className="px-4 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
//                         >
//                           View Consultation
//                         </button>
//                       </td>

//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DoctorConsultations;


// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { getConsultedAppointments } from "../../services/doctorService";

// // const DoctorConsultations = () => {
// //   const [consultations, setConsultations] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     fetchConsultedAppointments();
// //   }, []);

// //   const fetchConsultedAppointments = async () => {
// //     try {
// //       const res = await getConsultedAppointments();
// //       setConsultations(res.data.data || []);
// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) {
// //     return <p className="text-center mt-10">Loading consultations...</p>;
// //   }

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-2xl font-semibold mb-6">Consulted Appointments</h1>

// //       <div className="bg-white shadow rounded-lg overflow-x-auto">
// //         <table className="min-w-full border">
// //           <thead className="bg-gray-50">
// //             <tr>
// //               <th className="px-6 py-3 text-left">Patient</th>
// //               <th className="px-6 py-3 text-left">Date</th>
// //               <th className="px-6 py-3 text-left">Time</th>
// //               <th className="px-6 py-3 text-center">Action</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {consultations.map((item) => (
// //               <tr key={item.id} className="border-t hover:bg-gray-50">
// //                 <td className="px-6 py-4">
// //                   <div className="font-medium">{item.patient_name}</div>
// //                   <div className="text-sm text-gray-500">
// //                     {item.patient?.phone}
// //                   </div>
// //                 </td>
// //                 <td className="px-6 py-4">{item.appointment_date}</td>
// //                 <td className="px-6 py-4">{item.appointment_time}</td>
// //                 <td className="px-6 py-4 text-center">
// //                   <button
// //                     onClick={() =>
// //                       navigate(`/doctor/consultation/${item.consultation_id}`)
// //                     }
// //                     className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
// //                   >
// //                     View Consultation
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DoctorConsultations;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getConsultedAppointments,
  getPrescription,
} from "../../services/doctorService";
import { formatDateDMY } from "../utils"; // 🔹 import utility

const DoctorConsultations = () => {
  const [consultations, setConsultations] = useState([]);
  const [prescriptionMap, setPrescriptionMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("today"); // 🔹 tab state
  const [search, setSearch] = useState("");


  const navigate = useNavigate();

  useEffect(() => {
    fetchConsultedAppointments();
  }, []);

  const fetchConsultedAppointments = async () => {
    try {
      const res = await getConsultedAppointments();
      const data = res.data.data || [];
      setConsultations(data);

      // 🔹 Check prescription existence
      const map = {};
      await Promise.all(
        data.map(async (item) => {
          try {
            await getPrescription(item.id);
            map[item.id] = true;
          } catch {
            map[item.id] = false;
          }
        })
      );
      setPrescriptionMap(map);
    } catch (error) {
      console.error("Error fetching consultations", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Today date in YYYY-MM-DD
  const todayDate = new Date().toISOString().split("T")[0];

  // 🔹 Filter logic
  const filteredConsultations =
    activeTab === "today"
      ? consultations.filter(
          (item) => item.appointment_date === todayDate
        )
      : consultations;

  const searchedConsultations = filteredConsultations.filter(
  (item) => {
    const patientName =
      item.patient_name?.toLowerCase() || "";

    const appointmentDate =
      item.appointment_date || "";

    const query = search.toLowerCase();

    return (
      patientName.includes(query) ||
      appointmentDate.includes(query)
    );
  }
);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 text-lg">Loading consultations...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Consultations
        </h1>
        <p className="text-sm text-gray-500">
          Manage consulted appointments
        </p>
      </div>


      {/* 🔍 Search */}
      <div className="mb-4 flex justify-end">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by patient name or date"
          className="w-full sm:w-80 px-4 py-2 border rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* 🔹 Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("today")}
          className={`px-4 py-2 rounded-md text-sm font-medium ${
            activeTab === "today"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Today’s Appointments
        </button>

        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-md text-sm font-medium ${
            activeTab === "all"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All Consultations
        </button>
      </div>

      


      {searchedConsultations.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500 text-lg">
            No consultations found.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Appointment Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Appointment Time
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Status
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {searchedConsultations.map((item) => {
                const hasPrescription = prescriptionMap[item.id];

                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <div className="font-medium">
                        {item.patient_name || "N/A"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.patient?.phone}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-700">
                      {formatDateDMY(item.appointment_date)}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-700">
                      {item.appointment_time}
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Consulted
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() =>
                          navigate(
                            `/doctor/consultation/${item.id}`
                          )
                        }
                        className="px-4 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
                      >
                        View Consultation
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DoctorConsultations;

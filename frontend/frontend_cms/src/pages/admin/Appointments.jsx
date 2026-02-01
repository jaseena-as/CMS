// import { useEffect, useState } from "react";
// import { getAllAppointments } from "../../services/adminService";

// const Appointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const data = await getAllAppointments();
//       setAppointments(data || []);
//     } catch (err) {
//       console.error("Error fetching appointments", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <p className="p-6">Loading appointments...</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-semibold mb-4">Appointments</h2>

//       <table className="w-full border">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="border p-2">Patient</th>
//             <th className="border p-2">Doctor</th>
//             <th className="border p-2">Date</th>
//             <th className="border p-2">Time</th>
//             <th className="border p-2">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {appointments.map((appt) => (
//             <tr key={appt.id}>
//               <td className="border p-2">{appt.patient_name}</td>
//               <td className="border p-2">{appt.doctor_name}</td>
//               <td className="border p-2">{appt.appointment_date}</td>
//               <td className="border p-2">{appt.appointment_time}</td>
//               <td className="border p-2">{appt.status}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Appointments;




import { useEffect, useState } from "react";
import { getAllAppointments } from "../../services/adminService";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);


  useEffect(() => {
    fetchAppointments();
  }, []);

  // const fetchAppointments = async () => {
  //   try {
  //     const data = await getAllAppointments();
  //     setAppointments(data || []);
  const fetchAppointments = async (query = "") => {
  try {
    const data = await getAllAppointments(query);
    setAppointments(data || []);
  } catch (err) {
      console.error("Error fetching appointments", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
  const value = e.target.value;
  setSearch(value);

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  const timeout = setTimeout(() => {
    fetchAppointments(value);
  }, 400);

  setSearchTimeout(timeout);
};


  if (loading)
    return (
      <div className="p-6 text-gray-500 text-sm">
        Loading appointments...
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow">

        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Appointments
          </h2>
        </div>

        {/* Search */}
<div className="px-6 py-4 border-b bg-white">
  <div className="relative w-full sm:w-96">
    <input
      type="text"
      value={search}
      onChange={handleSearch}
      placeholder="Search by patient, doctor or date..."
      className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
      🔍
    </span>
  </div>
</div>


        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">Patient</th>
                <th className="px-6 py-3 text-left">Doctor</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Time</th>
                <th className="px-6 py-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {appointments.map((appt) => (
                <tr
                  key={appt.id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {appt.patient_name}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {appt.doctor_name}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {appt.appointment_date}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {appt.appointment_time}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {appt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            No appointments found
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;


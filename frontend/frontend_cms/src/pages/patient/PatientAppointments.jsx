// import { useEffect, useState } from "react";
// import { getPatientAppointments } from "../../services/patientService";

// const PatientAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const data = await getPatientAppointments();
//       setAppointments(data.appointments);
//     } catch (error) {
//       console.error("Error fetching appointments", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <p>Loading appointments...</p>;

//   return (
//     <div>
//       <h2>My Appointments</h2>

//       {appointments.length === 0 ? (
//         <p>No appointments found</p>
//       ) : (
//         appointments.map((appt) => (
//           <div key={appt.appointment_id} style={{ border: "1px solid #ccc", marginBottom: 10, padding: 10 }}>
//             <p><strong>Date:</strong> {appt.date}</p>
//             <p><strong>Time:</strong> {appt.time}</p>
//             <p><strong>Doctor:</strong> {appt.doctor_name}</p>
//             <p><strong>Department:</strong> {appt.department}</p>
//             <p><strong>Status:</strong> {appt.status}</p>
//             <p>
//               <strong>Consultation:</strong>{" "}
//               {appt.has_consultation ? "Completed" : "Not yet"}
//             </p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default PatientAppointments;


import { useEffect, useState } from "react";
import { getPatientAppointments } from "../../services/patientService";
import {formatDateDMY} from "../utils";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const data = await getPatientAppointments();
      setAppointments(data.appointments);
    } catch (error) {
      console.error("Error fetching appointments", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">
        Loading appointments...
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        My Appointments
      </h2>

      {appointments.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center text-gray-500">
          No appointments found
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appt) => (
            <div
              key={appt.appointment_id}
              className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-3">
                <p className="text-lg font-medium text-gray-700">
                  {formatDateDMY(appt.date)} • {appt.time}
                </p>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    appt.status === "COMPLETED"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {appt.status}
                </span>
              </div>

              <p className="text-gray-600">
                <span className="font-medium">Doctor:</span>{" "}
                {appt.doctor_name}
              </p>

              <p className="text-gray-600">
                <span className="font-medium">Department:</span>{" "}
                {appt.department}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Consultation:{" "}
                <span className="font-medium">
                  {appt.has_consultation ? "Completed" : "Pending"}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;


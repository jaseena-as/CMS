import { useEffect, useState } from "react";
import { getPatientAppointments } from "../../services/patientService";
import { formatDateDMY } from "../utils";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // 🔹 search state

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

  // 🔹 Filtered appointments based on search
  const filteredAppointments = appointments.filter((appt) => {
    const doctorName = appt.doctor_name?.toLowerCase() || "";
    const appointmentDate = appt.date || "";
    const query = search.toLowerCase();

    return (
      doctorName.includes(query) || appointmentDate.includes(query)
    );
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        My Appointments
      </h2>

      {/* 🔍 Search Box */}
      <div className="mb-4 flex justify-end">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by doctor or date..."
          className="w-full sm:w-80 px-4 py-2 border rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {filteredAppointments.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center text-gray-500">
          No appointments found
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredAppointments.map((appt) => (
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


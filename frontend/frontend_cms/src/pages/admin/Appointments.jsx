import { useEffect, useState } from "react";
import { getAllAppointments } from "../../services/adminService";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const data = await getAllAppointments();
      setAppointments(data || []);
    } catch (err) {
      console.error("Error fetching appointments", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="p-6">Loading appointments...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Appointments</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Patient</th>
            <th className="border p-2">Doctor</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Time</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id}>
              <td className="border p-2">{appt.patient_name}</td>
              <td className="border p-2">{appt.doctor_name}</td>
              <td className="border p-2">{appt.appointment_date}</td>
              <td className="border p-2">{appt.appointment_time}</td>
              <td className="border p-2">{appt.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Appointments;

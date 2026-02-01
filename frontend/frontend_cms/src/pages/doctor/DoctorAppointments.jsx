import { useEffect, useState } from "react";
import { getPendingAppointments } from "../../services/doctorService";
import { useNavigate } from "react-router-dom";
import {formatDateDMY} from "../utils";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getPendingAppointments().then(res => {
      setAppointments(res.data.data);
    });
  }, []);

  const filteredAppointments = appointments.filter((appt) =>
  appt.patient_name
    ?.toLowerCase()
    .includes(search.toLowerCase())
);


  

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        Pending Appointments
      </h1>

      {/* 🔍 Search */}
      <div className="mb-4 flex justify-end">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by patient name..."
          className="w-full sm:w-80 px-4 py-2 border rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>


      {filteredAppointments.length === 0 && (
        <p className="text-gray-500">No pending appointments</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {filteredAppointments.map(appt => (
          <div
            key={appt.id}
            className="bg-white rounded-xl shadow p-5 border"
          >
            <div className="space-y-1">
              <p className="text-sm text-gray-500">
                Patient
              </p>
              <p className="font-medium text-gray-800">
                {appt.patient_name}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Appointment Details
              </p>
              <p className="text-gray-700">
                {formatDateDMY(appt.appointment_date)} • {appt.appointment_time}
              </p>
            </div>

            <button
              onClick={() =>
                navigate(`/doctor/appointments/${appt.id}/consultation`)
              }
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Start Consultation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorAppointments;

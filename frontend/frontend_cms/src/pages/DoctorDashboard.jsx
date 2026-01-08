import { useEffect, useState } from "react";

const DoctorDashboard = () => {
  const [stats, setStats] = useState({
    consultations: 0,
    appointments: 0,
    prescriptions: 0,
  });

  useEffect(() => {
    // later replace with API calls
    setStats({
      consultations: 12,
      appointments: 5,
      prescriptions: 9,
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">Total Consultations</p>
          <h2 className="text-3xl font-bold mt-2">{stats.consultations}</h2>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">Appointments</p>
          <h2 className="text-3xl font-bold mt-2">{stats.appointments}</h2>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">Prescriptions Given</p>
          <h2 className="text-3xl font-bold mt-2">{stats.prescriptions}</h2>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;

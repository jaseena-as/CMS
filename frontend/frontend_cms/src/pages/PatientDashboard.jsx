import { useEffect, useState } from "react";
import { getPatientDashboard } from "../services/patientService";

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-3xl font-semibold text-gray-800 mt-2">{value}</p>
  </div>
);

const PatientDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await getPatientDashboard();
      console.log("Stats recieved",data);
      setStats(data.data);
    } catch (error) {
      console.error("Dashboard load failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">
        Loading dashboard...
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Patient Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Appointments"
          value={stats.total_appointments}
        />
        <StatCard
          title="Upcoming Appointments"
          value={stats.upcoming_appointments}
        />
        <StatCard
          title="Consultations Completed"
          value={stats.completed_consultations}
        />
        <StatCard
          title="Prescriptions Received"
          value={stats.prescriptions_received}
        />
      </div>
    </div>
  );
};

export default PatientDashboard;





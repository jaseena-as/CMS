import { useEffect, useState } from "react";
import { getDoctorDashboardStats } from "../services/doctorService";

const DoctorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getDoctorDashboardStats();
      setStats(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* TOTAL */}
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Appointments</p>
          <h2 className="text-3xl font-bold mt-2">
            {stats.total_appointments}
          </h2>
        </div>

        {/* TODAY */}
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Today’s Appointments</p>
          <h2 className="text-3xl font-bold mt-2">
            {stats.todays_appointments}
          </h2>
        </div>

        {/* CONSULTED */}
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Consulted</p>
          <h2 className="text-3xl font-bold mt-2 text-green-600">
            {stats.consulted_appointments}
          </h2>
        </div>

        {/* PENDING */}
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Today Pending</p>
          <h2 className="text-3xl font-bold mt-2 text-orange-600">
            {stats.todays_pending}
          </h2>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;

import { useEffect, useState } from "react";
import { getReceptionistDashboardStats } from "../services/receptionistService";
import { toast } from "react-toastify"

const ReceptionistDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getReceptionistDashboardStats();
      setStats(data);
    } catch (err) {
      toast.error("Failed to load receptionist dashboard");
    }
  };

  if (!stats) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome, Receptionist 👋</h2>
      <p className="text-gray-600">
        Manage patients, appointments, and billing efficiently.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Patients" value={stats.patients} />
        <StatCard title="Appointments" value={stats.appointments} />
        <StatCard title="Today's Appointments" value={stats.today_appointments} />
        <StatCard title="Pending Bills" value={stats.pending_bills} />
      </div>
    </div>
  );
};

export default ReceptionistDashboard;

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg shadow p-4">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome, Admin 👋</h2>
      <p className="text-gray-600">
        Manage users, patients, appointments, consultations, and billing.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Users" value="120" />
        <StatCard title="Patients" value="340" />
        <StatCard title="Appointments" value="45" />
        <StatCard title="Pending Bills" value="18" />
      </div>
    </div>
  );
};

export default AdminDashboard;

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg shadow p-4">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);

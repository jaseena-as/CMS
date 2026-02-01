import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getAllUsers } from "../../services/adminService";
import { User } from "lucide-react";

const roleColors = {
  ADMIN: "bg-purple-100 text-purple-700",
  DOCTOR: "bg-blue-100 text-blue-700",
  RECEPTIONIST: "bg-green-100 text-green-700",
  PATIENT: "bg-yellow-100 text-yellow-700",
};

const AllUsers = () => {
  const { auth } = useAuth(); // only to ensure auth exists
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers();
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    if (auth?.access) fetchUsers();
  }, [auth]);

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Loading users...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">{error}</p>;
  }

  const filteredUsers = users.filter((user) => {
  const email = user.email?.toLowerCase() || "";
  const role = user.role?.toLowerCase() || "";
  const id = String(user.id);

  const query = search.toLowerCase();

  return (
    email.includes(query) ||
    role.includes(query) ||
    id.includes(query)
  );
});


  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">All Users</h1>

      <input
  type="text"
  placeholder="Search by email, role, or user ID..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
    {filteredUsers.length === 0 ? (
  <p className="text-center text-gray-500">
    No users found
  </p>
) : (

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gray-100 rounded-full">
                <User className="text-gray-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  {user.email}
                </h2>
                <p className="text-sm text-gray-500">
                  User ID: {user.id}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  roleColors[user.role]
                }`}
              >
                {user.role}
              </span>

              <span
                className={`text-sm font-medium ${
                  user.is_active
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {user.is_active ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
      
  );
};

export default AllUsers;

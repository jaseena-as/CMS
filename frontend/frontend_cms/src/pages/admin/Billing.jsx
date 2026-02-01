import { useEffect, useState } from "react";
import { getAllBillings } from "../../services/adminService";
import { toast } from "react-toastify";

const Billing = () => {
  const [billings, setBillings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);


  useEffect(() => {
    fetchBillings();
  }, []);

  const fetchBillings = async (query = "") => {
  try {
    const data = await getAllBillings(query);
    setBillings(data || []);
    } catch (err) {
      toast.error("Failed to load billings");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
  const value = e.target.value;
  setSearch(value);

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  const timeout = setTimeout(() => {
    fetchBillings(value);
  }, 400);

  setSearchTimeout(timeout);
};


  if (loading) {
    return <p className="p-6">Loading billings...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Billing Records</h1>

      {/* Search */}
    <div className="mb-4 flex justify-between items-center">
      <div className="relative w-full sm:w-96">
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search by patient, doctor or status..."
          className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        <span className="absolute left-3 top-2.5 text-gray-400">
          🔍
        </span>
      </div>
    </div>


      {billings.length === 0 ? (
        <p className="text-gray-500">No billing records found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Consultation Fee</th>
                <th className="px-4 py-3">Medicine</th>
                <th className="px-4 py-3">Tests</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {billings.map((bill) => (
                <tr
                  key={bill.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-2 font-medium">
                    {bill.patient_name}
                  </td>

                  <td className="px-4 py-2">
                    {bill.doctor_name}
                  </td>

                  <td className="px-4 py-2">
                    ₹{bill.consultation_fee}
                  </td>

                  <td className="px-4 py-2">
                    ₹{bill.medicine_charges}
                  </td>

                  <td className="px-4 py-2">
                    ₹{bill.test_charges}
                  </td>

                  <td className="px-4 py-2 font-semibold">
                    ₹{bill.total_amount}
                  </td>

                  <td className="px-4 py-2">
                    <StatusBadge status={bill.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* ================= STATUS BADGE ================= */

const StatusBadge = ({ status }) => {
  const base =
    "px-2 py-1 rounded text-xs font-semibold inline-block";

  if (status === "PAID") {
    return (
      <span className={`${base} bg-green-100 text-green-700`}>
        Paid
      </span>
    );
  }

  return (
    <span className={`${base} bg-yellow-100 text-yellow-700`}>
      Pending
    </span>
  );
};

export default Billing;

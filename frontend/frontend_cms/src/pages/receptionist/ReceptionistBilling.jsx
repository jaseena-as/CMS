import { useEffect, useState } from "react";
import {
  getAllBillings,
  updateBillingStatus,
} from "../../services/adminService";

const ReceptionistBilling = () => {
  const [billings, setBillings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBillings = async () => {
    try {
      setLoading(true);
      const res = await getAllBillings();
      setBillings(res); // expect array
    } catch (err) {
      console.error(err);
      alert("Failed to load billings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillings();
  }, []);

  const markAsPaid = async (consultationId) => {
    if (!window.confirm("Mark this billing as PAID?")) return;

    try {
      await updateBillingStatus(consultationId, "PAID");
      fetchBillings();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
        "Unable to update billing status"
      );
    }
  };

  if (loading) return <p>Loading billings...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Billings</h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Patient</th>
              <th className="border p-2">Doctor</th>
              <th className="border p-2">Consultation Fee</th>
              <th className="border p-2">Medicine</th>
              <th className="border p-2">Tests</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {billings.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center p-4">
                  No billings found
                </td>
              </tr>
            )}

            {billings.map((bill) => (
              <tr key={bill.id}>
                <td className="border p-2">{bill.patient_name}</td>
                <td className="border p-2">{bill.doctor_name}</td>
                <td className="border p-2">{bill.consultation_fee}</td>
                <td className="border p-2">{bill.medicine_charges}</td>
                <td className="border p-2">{bill.test_charges}</td>
                <td className="border p-2 font-semibold">
                  {bill.total_amount}
                </td>
                <td className="border p-2">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      bill.status === "PAID"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {bill.status}
                  </span>
                </td>
                <td className="border p-2">
                  {bill.status === "PENDING" && (
                    <button
                      onClick={() =>
                        markAsPaid(bill.consultation_id)
                      }
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReceptionistBilling;

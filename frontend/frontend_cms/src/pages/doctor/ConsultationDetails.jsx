import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getPrescription,
  getBilling,
} from "../../services/doctorService";

const ConsultationDetails = () => {
  const { consultationId } = useParams();
  const navigate = useNavigate();

  const [prescription, setPrescription] = useState(null);
  const [billing, setBilling] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const pres = await getPrescription(consultationId);
      setPrescription(pres.data.data);
    } catch {
      setPrescription(null);
    }

    try {
      const bill = await getBilling(consultationId);
      setBilling(bill.data.data);
    } catch {
      setBilling(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Consultation Details
      </h1>

      {/* PRESCRIPTION */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-700">
            Prescription
          </h2>
        </div>

        <div className="px-6 py-4">
          {prescription ? (
            <table className="min-w-full text-sm border">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Medicine</th>
                  <th className="px-4 py-2 text-left">Variant</th>
                  <th className="px-4 py-2 text-left">Duration</th>
                </tr>
              </thead>
              <tbody>
                {prescription.items.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="px-4 py-2">
                      {item.medicine_name}
                    </td>
                    <td className="px-4 py-2">
                      {item.variant_name}
                    </td>
                    <td className="px-4 py-2">
                      {item.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">
              Prescription not created yet.
            </p>
          )}

          <button
            onClick={() =>
              navigate(
                `/doctor/consultations/${consultationId}/prescription`
              )
            }
            className="mt-4 px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            {prescription ? "Edit Prescription" : "Create Prescription"}
          </button>
        </div>
      </div>

      {/* BILLING */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-700">
            Billing
          </h2>
        </div>

        <div className="px-6 py-4">
          {billing ? (
            <table className="min-w-full text-sm border">
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-2">Consultation Fee</td>
                  <td className="px-4 py-2">
                    ₹{billing.consultation_fee}
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2">Medicine Charges</td>
                  <td className="px-4 py-2">
                    ₹{billing.medicine_charges}
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2">Test Charges</td>
                  <td className="px-4 py-2">
                    ₹{billing.test_charges}
                  </td>
                </tr>
                <tr className="border-t font-semibold">
                  <td className="px-4 py-2">Total</td>
                  <td className="px-4 py-2">
                    ₹{billing.total_amount}
                  </td>
                </tr>
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">
              Billing not created yet.
            </p>
          )}

          <button
            onClick={() =>
              navigate(`/doctor/billing/${consultationId}`)
            }
            className="mt-4 px-4 py-2 text-sm rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {billing ? "Edit Billing" : "Create Billing"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsultationDetails;

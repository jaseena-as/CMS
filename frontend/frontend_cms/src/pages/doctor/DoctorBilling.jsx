// import { useParams, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { createBilling } from "../../services/doctorService";

// const DoctorBilling = () => {
//   const { consultationId } = useParams();
//   const [fee, setFee] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async () => {
//     await createBilling(consultationId, {
//       consultation_fee: fee
//     });
//     alert("Billing created successfully");
//     navigate('doctor/consultations')
//   };

//   return (
//     <div className="flex justify-center mt-16">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//         <h2 className="text-xl font-semibold mb-6 text-gray-800">
//           Billing
//         </h2>

//         <label className="block text-sm text-gray-600 mb-2">
//           Consultation Fee
//         </label>
//         <input
//           type="number"
//           className="w-full border rounded-lg px-3 py-2 mb-6"
//           value={fee}
//           onChange={e => setFee(e.target.value)}
//         />

//         <button
//           onClick={handleSubmit}
//           className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
//         >
//           Submit Billing
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DoctorBilling;



import { useParams } from "react-router-dom";
import { useState } from "react";
import { createBilling } from "../../services/doctorService";

const DoctorBilling = () => {
  const { consultationId } = useParams();

  const [fee, setFee] = useState("");
  const [billing, setBilling] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await createBilling(consultationId, {
        consultation_fee: fee
      });

      setBilling(res.data.data);   // 👈 store billing
      setMessage(res.data.message);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Billing failed"
      );
      setMessage("");
    }
  };

  return (
    <div className="flex justify-center mt-16">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Billing
        </h2>

        {/* SUCCESS / ERROR MESSAGE */}
        {message && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* INPUT */}
        <label className="block text-sm text-gray-600 mb-2">
          Consultation Fee
        </label>
        <input
          type="number"
          className="w-full border rounded-lg px-3 py-2 mb-6"
          value={fee}
          onChange={e => setFee(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Submit Billing
        </button>

        {/* BILL DETAILS */}
        {billing && (
          <div className="mt-8 border-t pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Bill Summary
            </h3>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Consultation Fee</span>
                <span>₹ {billing.consultation_fee}</span>
              </div>

              <div className="flex justify-between">
                <span>Medicine Charge</span>
                <span>₹ {billing.medicine_charges}</span>
              </div>

              <div className="flex justify-between">
                <span>Test Charge</span>
                <span>₹ {billing.test_charges}</span>
              </div>

              <div className="flex justify-between font-semibold text-gray-800 border-t pt-2">
                <span>Total Amount</span>
                <span>₹ {billing.total_amount}</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DoctorBilling;

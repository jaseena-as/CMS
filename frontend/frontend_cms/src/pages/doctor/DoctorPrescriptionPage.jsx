// import { useParams } from "react-router-dom";
// import DoctorPrescriptionForm from "./DoctorPrescriptionForm";

// const DoctorPrescriptionPage = () => {
//   const { consultationId } = useParams();

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h2 className="text-xl font-semibold mb-4">Prescription</h2>

//       <DoctorPrescriptionForm
//         consultationId={consultationId}
//         onSuccess={() => {
//           // optional: redirect or toast
//         }}
//       />
//     </div>
//   );
// };

// export default DoctorPrescriptionPage;




import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import {
  getPrescription,
  savePrescription,
  updatePrescription,
} from "../../services/doctorService";
import DoctorPrescriptionForm from "./DoctorPrescriptionForm";
import { toast } from "react-toastify";

const DoctorPrescriptionPage = () => {
  const { consultationId } = useParams();

  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchPrescription();
  }, [consultationId]);

  const fetchPrescription = async () => {
    try {
      const res = await getPrescription(consultationId);
      setPrescription(res.data.data);
    } catch {
      setPrescription(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (prescription) {
        await updatePrescription(consultationId, data);
        toast.success("Prescription updated");
         navigate('/doctor/consultations/',{ replace: true});
      } else {
        await savePrescription(consultationId, data);
        toast.success("Prescription created");
      }
      fetchPrescription();
      setIsEdit(false);
    } catch {
      toast.error("Failed to save prescription");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow">

        <div className="border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Prescription</h2>

          {prescription && !isEdit && (
            <button
              onClick={() => setIsEdit(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          )}
        </div>

        {/* ===== VIEW MODE ===== */}
        {!isEdit && prescription && (
          <div className="p-6 space-y-4">
            {prescription.items.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 bg-gray-50"
              >
                <div className="font-semibold text-gray-800">
                  {item.medicine}
                </div>

                <div className="text-sm text-gray-600">
                  Variant: {item.medicine_name}
                </div>

                <div className="text-sm text-gray-600">
                  Duration: {item.duration}
                </div>

                {item.instructions && (
                  <div className="text-sm text-gray-600">
                    Instructions: {item.instructions}
                  </div>
                )}

                {item.medical_test_name && (
                  <div className="text-sm text-gray-600">
                    Test: {item.medical_test_name}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ===== CREATE / EDIT FORM ===== */}
        {(isEdit || !prescription) && (
          <div className="p-6 border-t">
            <DoctorPrescriptionForm
              consultationId={consultationId}
              initialData={prescription}
              onSubmit={handleSubmit}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorPrescriptionPage;

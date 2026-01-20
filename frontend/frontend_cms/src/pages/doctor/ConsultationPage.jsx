import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  startConsultation,
  updateConsultation
} from "../../services/doctorService";

const ConsultationPage = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    symptoms: "",
    diagnosis: "",
    notes: ""
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = isEditing
      ? await updateConsultation(appointmentId, form)
      : await startConsultation(appointmentId, form);

    const consultationId = res.data.data.id;

    navigate(
      `/doctor/consultations/${consultationId}/prescription`
    );
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Consultation
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-medium mb-1">
            Symptoms
          </label>
          <textarea
            className="w-full border rounded-lg p-2"
            rows="3"
            required
            onChange={(e) =>
              setForm({ ...form, symptoms: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Diagnosis
          </label>
          <textarea
            className="w-full border rounded-lg p-2"
            rows="3"
            required
            onChange={(e) =>
              setForm({ ...form, diagnosis: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Notes
          </label>
          <textarea
            className="w-full border rounded-lg p-2"
            rows="2"
            onChange={(e) =>
              setForm({ ...form, notes: e.target.value })
            }
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
          >
            Save & Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConsultationPage;

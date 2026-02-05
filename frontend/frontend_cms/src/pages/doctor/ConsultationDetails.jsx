import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getConsultation,
  updateConsultation,
} from "../../services/doctorService";
import { toast } from "react-toastify";

const ConsultationDetails = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [consultation, setConsultation] = useState(null);
  const [form, setForm] = useState({
    symptoms: "",
    diagnosis: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (appointmentId) {
      fetchConsultation();
    }
  }, [appointmentId]); // ✅ NO location.pathname

  const fetchConsultation = async () => {
    try {
      const res = await getConsultation(appointmentId);
      const data = res.data;

      setConsultation(data);
      setForm({
        symptoms: data.symptoms || "",
        diagnosis: data.diagnosis || "",
        notes: data.notes || "",
      });
    } catch (err) {
      toast.error("Failed to load consultation");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await updateConsultation(appointmentId, form);
      await fetchConsultation();
      setIsEdit(false);
      toast.success("Consultation updated successfully");
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">

      {/* ================= PATIENT DETAILS ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-semibold">Patient Details</h2>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Info label="Patient Name" value={consultation?.patient?.name} />
          <Info label="Gender" value={consultation?.patient?.gender} />
          <Info label="Age" value={consultation?.patient?.age} />
          <Info label="Phone" value={consultation?.patient?.phone} />
        </div>
      </div>

      {/* ================= CONSULTATION DETAILS ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
        <div className="border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Consultation Details</h2>

          {!isEdit && (
            <button
              onClick={() => setIsEdit(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          )}
        </div>

        <div className="p-6 space-y-6">
          {["symptoms", "diagnosis", "notes"].map((field) => (
            <div key={field}>
              <label className="text-sm font-semibold capitalize text-gray-600">
                {field}
              </label>

              {isEdit ? (
                <textarea
                  className="w-full mt-2 border rounded p-3"
                  rows={3}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                />
              ) : (
                <div className="bg-gray-50 border rounded p-4 mt-2">
                  {consultation?.[field] || "—"}
                </div>
              )}
            </div>
          ))}
        </div>

        {isEdit && (
          <div className="border-t px-6 py-4 flex justify-end gap-3">
            <button
              onClick={() => setIsEdit(false)}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdate}
              disabled={saving}
              className="bg-blue-600 text-white px-5 py-2 rounded"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        )}

        <button
          onClick={() =>
            navigate(`/doctor/prescription/${consultation.id}`)
          }
          className="bg-indigo-600 text-white px-4 py-2 rounded m-8"
        >
          View Prescription
        </button>

      </div>
    </div>
    

  );
};

const Info = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold text-gray-800">{value || "—"}</p>
  </div>
);

export default ConsultationDetails;

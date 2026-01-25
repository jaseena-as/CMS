import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAppointmentById,
  updateAppointment,
} from "../../services/receptionistService";
import { toast } from "react-toastify";

const AppointmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    appointment_date: "",
    appointment_time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointment();
  }, []);

  const fetchAppointment = async () => {
    try {
      const data = await getAppointmentById(id);

      // 🔑 VERY IMPORTANT: map only required fields
      setFormData({
        patient: data.patient,
        doctor: data.doctor,
        appointment_date: data.appointment_date,
        appointment_time: data.appointment_time,
        notes: data.notes || "",
      });
    } catch {
      toast.error("Failed to load appointment");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await updateAppointment(id, formData);
      navigate("/receptionist/appointments");
    } catch (err) {
      toast.error(err.response?.data?.errors || "Update failed");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded space-y-4">
      <h2 className="text-xl font-semibold">Edit Appointment</h2>

      <Input label="Patient ID" name="patient" value={formData.patient} onChange={handleChange} />
      <Input label="Doctor ID" name="doctor" value={formData.doctor} onChange={handleChange} />

      <Input type="date" label="Date" name="appointment_date" value={formData.appointment_date} onChange={handleChange} />
      <Input type="time" label="Time" name="appointment_time" value={formData.appointment_time} onChange={handleChange} />

      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        Update Appointment
      </button>
    </div>
  );
};

export default AppointmentForm;

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-sm">{label}</label>
    <input {...props} className="w-full border rounded px-3 py-2" />
  </div>
);

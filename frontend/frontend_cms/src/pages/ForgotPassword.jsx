// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   sendOtp,
//   verifyOtp,
//   resetPassword,
// } from "../services/passwordService";

// const ForgotPassword = () => {
//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // STEP 1
//   const handleSendOtp = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await sendOtp(email);
//       setStep(2);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to send OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // STEP 2
//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await verifyOtp(email, otp);
//       setStep(3);
//     } catch (err) {
//       alert(err.response?.data?.message || "Invalid OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // STEP 3
//   const handleResetPassword = async (e) => {
//     e.preventDefault();

//     if (password !== confirm) {
//       alert("Passwords do not match");
//       return;
//     }
//     if (!email || !otp || !password) return; // sanity check
//     setLoading(true);

    
//     try {
//       await resetPassword(email, otp, password);
//       alert("Password reset successful");
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative flex-1 flex items-center justify-center bg-gray-100 px-4">
//       <div className="w-full max-w-md bg-gray-200 rounded-xl shadow-lg p-8">
//         <h2 className="text-2xl font-semibold text-center mb-6">
//           {step === 1 && "Enter your registered email to reset the password"}
//           {step === 2 && "Verify OTP"}
//           {step === 3 && "Reset Password"}
//         </h2>

//         {/* STEP 1 */}
//         {step === 1 && (
//           <form onSubmit={handleSendOtp} className="space-y-4">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />

//             <button
//               disabled={loading}
//               className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//             >
//               {loading ? "Sending OTP..." : "Send OTP"}
//             </button>
//           </form>
//         )}

//         {/* STEP 2 */}
//         {step === 2 && (
//           <form onSubmit={handleVerifyOtp} className="space-y-4">
//             <input
//               type="text"
//               placeholder="Enter OTP"
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               required
//             />

//             <button
//               disabled={loading}
//               className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//             >
//               {loading ? "Verifying..." : "Verify OTP"}
//             </button>

//             <button
//               type="button"
//               onClick={handleSendOtp}
//               disabled={loading}
//               className="w-full text-sm text-blue-600 hover:underline"
//             >
//               Resend OTP
//             </button>
//           </form>
//         )}

//         {/* STEP 3 */}
//         {step === 3 && (
//           <form onSubmit={handleResetPassword} className="space-y-4">
//             <input
//               type="password"
//               placeholder="New password"
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />

//             <input
//               type="password"
//               placeholder="Confirm password"
//               className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               value={confirm}
//               onChange={(e) => setConfirm(e.target.value)}
//               required
//             />

//             <button
//               disabled={loading}
//               className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//             >
//               {loading ? "Resetting..." : "Reset Password"}
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  sendOtp,
  verifyOtp,
  resetPassword,
} from "../services/passwordService";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // STEP 1
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendOtp(email);
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verifyOtp(email, otp);
      setStep(3);
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // STEP 3
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email, otp, password);
      toast.success("Password reset successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-1 items-center justify-center bg-cover bg-center relative"
      // style={{
      //   backgroundImage:
      //     "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",
      // }}
       style={{ backgroundImage: "url('/images/bg-cms.webp')" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* card */}
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          {step === 1 && "Enter your registered email"}
          {step === 2 && "Verify OTP"}
          {step === 3 && "Reset Password"}
        </h2>

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full text-sm text-blue-600 hover:underline"
            >
              Resend OTP
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <input
              type="password"
              placeholder="New password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;








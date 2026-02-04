
// import { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { getDoctorProfiles } from "../../services/adminService";

// const Doctors = () => {
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const [search, setSearch] = useState("");
//   const [searchTimeout, setSearchTimeout] = useState(null);

  


//   useEffect(() => {
//     fetchDoctors();
//   }, []);

//   // const fetchDoctors = async () => {
//   //   try {
//   //     const res = await getDoctorProfiles();
//   //     setDoctors(res.data); // 👈 doctor profiles list
//   //   } catch (err) {
//   //     console.error(err);
//   //   }finally {
//   //        setLoading(false);
//   //      }
//   // };

//   const fetchDoctors = async (search = "") => {
//   try {
//     const res = await getDoctorProfiles(search);
//     setDoctors(res.data);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(false);
//   }
// };

// const handleSearch = (e) => {
//   const value = e.target.value;
//   setSearch(value);

//   if (searchTimeout) {
//     clearTimeout(searchTimeout);
//   }

//   const timeout = setTimeout(() => {
//     fetchDoctors(value);
//   }, 400);

//   setSearchTimeout(timeout);
// };


//   if (loading) {
//     return <p className="text-gray-500">Loading doctors...</p>;
//    }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-semibold mb-6">Doctors</h1>

//       {/* Search */}
// <div className="mb-6 flex justify-between items-center">
//   <div className="relative w-full sm:w-96">
//     <input
//       type="text"
//       value={search}
//       onChange={handleSearch}
//       placeholder="Search doctor by name or specialization..."
//       className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300 
//                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
//                  bg-white shadow-sm"
//     />
//     <span className="absolute left-3 top-2.5 text-gray-400">
//       🔍
//     </span>
//   </div>
// </div>


//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {doctors.map((doc) => (
//           <div
//             key={doc.id}
//             className="bg-white rounded shadow p-4"
//           >
//             <h2 className="font-semibold text-lg">
//               { doc.name? doc.name : doc.user.email}
//             </h2>

//             <p className="text-sm text-gray-600">
//               {doc.specialization || "No specialization"}
//             </p>

//             <p className="text-sm mt-1">
//               Available:{" "}
//               <span
//                 className={
//                   doc.is_available ? "text-green-600" : "text-red-600"
//                 }
//               >
//                 {doc.is_available ? "Yes" : "No"}
//               </span>
//             </p>

//             <button
//               onClick={() => navigate(`/admin/doctors/${doc.id}`)}
//               className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//             >
//               View Profile
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Doctors;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDoctorProfiles } from "../../services/adminService";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors("", 1);
  }, []);

  const fetchDoctors = async (search = "", page = 1) => {
    try {
      const res = await getDoctorProfiles(search, page);

      setDoctors(res.data);
      setPage(res.current_page);
      setTotalPages(res.total_pages);
      setNextPage(res.next);
      setPrevPage(res.previous);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (searchTimeout) clearTimeout(searchTimeout);

    const timeout = setTimeout(() => {
      fetchDoctors(value, 1);
    }, 400);

    setSearchTimeout(timeout);
  };

  if (loading) return <p className="p-6">Loading doctors...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Doctors</h1>

      {/* Search */}
      <div className="mb-6">
        <div className="relative w-full sm:w-96">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search doctor by name or specialization..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       bg-white shadow-sm"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>
      </div>

      {/* Doctors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div key={doc.id} className="bg-white rounded shadow p-4">
            <h2 className="font-semibold text-lg">
             Dr. {doc.name || doc.user.email}
            </h2>

            <p className="text-sm text-gray-600">
              {doc.specialization || "No specialization"}
            </p>

            <p className="text-sm mt-1">
              Available:{" "}
              <span className={doc.is_available ? "text-green-600" : "text-red-600"}>
                {doc.is_available ? "Yes" : "No"}
              </span>
            </p>

            <button
              onClick={() => navigate(`/admin/doctors/${doc.id}`)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            disabled={!prevPage}
            onClick={() => fetchDoctors(search, page - 1)}
            className={`px-4 py-2 rounded border ${
              prevPage ? "bg-white" : "bg-gray-200 cursor-not-allowed"
            }`}
          >
            Previous
          </button>

          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={!nextPage}
            onClick={() => fetchDoctors(search, page + 1)}
            className={`px-4 py-2 rounded border ${
              nextPage ? "bg-white" : "bg-gray-200 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Doctors;

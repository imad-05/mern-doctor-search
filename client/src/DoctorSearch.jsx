import React, { useState } from 'react';
import axios from 'axios';

function DoctorSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchDoctors = async () => {
    setLoading(true);
    setError(null);
    setDoctors([]);

    try {
      const response = await axios.get(`http://localhost:5000/api/doctors/search?term=${searchTerm}`);
      setDoctors(response.data);
      if (response.data.length === 0 && searchTerm) {
        setError('لا توجد نتائج مطابقة لـ: ' + searchTerm);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('حدث خطأ أثناء الاتصال بالخادم. تأكد من أن الخادم الخلفي يعمل.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchDoctors();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <div className="container mx-auto p-4 max-w-4xl w-full"> 
        <h1 className="text-4xl font-extrabold mb-10 text-center text-purple-700 tracking-tight">
         ابحث عن طبيبك بفاس
        </h1>

        <form onSubmit={handleSearch} className="flex mb-12 shadow-2xl rounded-xl overflow-hidden transform hover:scale-[1.005] transition duration-300">
          <input
            type="text"
            // 💡 تحديث مكان البحث ليشمل المعلومات الجديدة
            placeholder="ابحث بالاسم، التخصص، المدينة، المصحة، أو العنوان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-5 border-none text-lg focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50 transition duration-150 ease-in-out text-right placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-purple-600 text-white px-8 py-5 text-lg font-semibold hover:bg-purple-700 transition duration-150 ease-in-out flex items-center justify-center disabled:opacity-50"
            disabled={loading}
          >
            {loading ? (
              <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'ابحث الآن'
            )}
          </button>
        </form>

        {error && <div className="text-red-700 p-4 bg-red-100 border-l-4 border-red-500 rounded-md text-center mb-6 shadow-md">{error}</div>}

        {/* عرض النتائج - تطوير الواجهة لعرض التفاصيل الجديدة */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500 hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5">
              <h2 className="text-xl font-bold text-gray-900 mb-2 border-b border-gray-100 pb-2">{doctor.name}</h2>
              <p className="text-purple-600 font-medium mb-3">
                التخصص: <span className="text-gray-700 font-semibold">{doctor.specialty}</span>
              </p>
              
              <div className="space-y-2 mt-4 text-sm">
                {/* 💡 عرض الحقول الجديدة */}
                {doctor.clinicName && (
                   <p className="text-gray-600">المصحة/العيادة: <span className="font-medium text-gray-800">{doctor.clinicName}</span></p>
                )}
                {doctor.address && (
                   <p className="text-gray-600">العنوان: <span className="text-gray-800">{doctor.address}</span></p>
                )}
                <p className="text-gray-600">المدينة: <span className="text-gray-800">{doctor.city}</span></p>
                <p className="text-gray-600">هاتف: <span className="text-gray-800">{doctor.phone}</span></p>
                
                {/* 💡 عرض أوقات العمل */}
                {doctor.workingHours && doctor.workingHours.length > 0 && (
                  <div className="pt-2 border-t border-gray-100 mt-2">
                    <p className="font-bold text-gray-700 mb-1">أوقات العمل:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {doctor.workingHours.map((wh, index) => (
                        <li key={index} className="text-gray-600">{wh.day}: {wh.time}</li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </div>
          ))}

          {!loading && doctors.length === 0 && !error && !searchTerm && (
            <div className="col-span-full text-center text-gray-500 p-10 bg-white border-2 border-dashed border-gray-300 rounded-xl shadow-inner">
              <p className="text-xl font-medium">استخدم شريط البحث أعلاه للعثور على طبيبك المثالي.</p>
              <p className="mt-2 text-sm">يمكنك البحث بالاسم، التخصص، المصحة أو العنوان الآن.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorSearch;
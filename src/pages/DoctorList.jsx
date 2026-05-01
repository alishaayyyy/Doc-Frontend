import { useEffect, useState } from 'react';
import api from '../api/axiosConfig'; // Naya import
import { toast } from 'react-toastify';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentSlot, setAppointmentSlot] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to view doctors');
        setLoading(false);
        return;
      }
      try {
        // Ab yahan sirf endpoint likhna hai
        const res = await api.get('/api/doctors', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctors(res.data);
        setLoading(false);
      } catch (err) {
        toast.error('Failed to load doctors');
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const handleBook = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  const submitBooking = async () => {
    if (!appointmentDate || !appointmentSlot) {
      toast.error("Please select both Date and Time Slot");
      return;
    }

    try {
      const token = localStorage.getItem('token');
      // Ab yahan bhi sirf endpoint
      await api.post('/api/appointments/book', 
        { 
          doctorId: selectedDoctor._id, 
          date: appointmentDate, 
          slot: appointmentSlot 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      toast.success("Appointment booked successfully!");
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Booking failed");
    }
  };

  return (
    <div className="min-h-screen p-8 text-white">
      <h1 className="text-4xl font-extrabold mb-10 text-center">Available Doctors</h1>
      
      {loading ? (
        <p className="text-center text-blue-200">Loading doctors...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl hover:bg-white/15 transition">
              <h3 className="text-2xl font-bold mb-4">{doctor.name}</h3>
              
              <button 
                onClick={() => handleBook(doctor)}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-white/20 p-8 rounded-2xl w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Book with {selectedDoctor.name}</h2>
            
            <label className="block text-sm text-gray-400 mb-1">Date</label>
            <input 
              type="date" 
              className="w-full p-3 rounded bg-slate-800 border border-white/20 text-white mb-4 focus:outline-none focus:border-blue-500"
              onChange={(e) => setAppointmentDate(e.target.value)}
            />

            <label className="block text-sm text-gray-400 mb-1">Select Time Slot</label>
            <select 
              className="w-full p-3 rounded bg-slate-800 border border-white/20 text-white mb-6 focus:outline-none focus:border-blue-500"
              onChange={(e) => setAppointmentSlot(e.target.value)}
            >
              <option value="">Choose a time</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="05:00 PM">05:00 PM</option>
            </select>

            <div className="flex gap-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 bg-gray-600 rounded hover:bg-gray-500 transition">Cancel</button>
              <button onClick={submitBooking} className="flex-1 py-2 bg-blue-600 rounded hover:bg-blue-500 font-bold transition">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorList;
import { useState, useEffect, useCallback } from 'react';
import api from '../api/axiosConfig'; 
import { toast } from 'react-toastify';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // useCallback use kiya taake fetch function stable rahe
  const fetchAppointments = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/api/appointments/my-appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (err) {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const filteredAppointments = appointments.filter(appt => {
    if (filter === 'all') return true;
    return appt.status?.toLowerCase() === filter;
  });

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      const token = localStorage.getItem('token');
      // Backend mein humne PATCH update kiya hai, toh yahan bhi .patch use ho raha hai
      await api.patch(`/api/appointments/cancel/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Appointment cancelled!");
      fetchAppointments(); // Refresh list
    } catch (err) {
      toast.error("Failed to cancel appointment");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this record?")) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/api/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Record removed!");
      setAppointments(appointments.filter(appt => appt._id !== id));
    } catch (err) {
      toast.error("Failed to remove record");
    }
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-8">My Appointments</h1>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'approved', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg capitalize ${
              filter === status ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
            } transition`}
          >
            {status}
          </button>
        ))}
      </div>
      
      {loading ? (<p>Loading...</p>) : filteredAppointments.length === 0 ? (
        <p className="text-gray-400">No appointments found for this filter.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.map((appt) => (
            <div key={appt._id} className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <h3 className="text-xl font-bold mb-2">{appt.doctor?.name || "Doctor"}</h3>
              <p className="text-blue-300">Date: {new Date(appt.date).toLocaleDateString()}</p>
              <p className="text-blue-300">Time: {appt.slot}</p>
              
              <div className={`mt-4 px-3 py-1 rounded-full text-sm inline-block ${
                appt.status?.toLowerCase() === 'approved' ? 'bg-green-500/20 text-green-400' : 
                appt.status?.toLowerCase() === 'cancelled' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {appt.status}
              </div>

              {appt.status?.toLowerCase() === 'pending' && (
                <button onClick={() => handleCancel(appt._id)} className="block w-full mt-4 bg-red-600 hover:bg-red-700 py-2 rounded-lg text-white font-semibold transition">
                  Cancel Appointment
                </button>
              )}

              {appt.status?.toLowerCase() === 'cancelled' && (
                <button onClick={() => handleDelete(appt._id)} className="block w-full mt-4 bg-transparent border border-red-500/50 text-red-400 hover:bg-red-500/10 py-2 rounded-lg font-semibold transition">
                  Remove Record
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
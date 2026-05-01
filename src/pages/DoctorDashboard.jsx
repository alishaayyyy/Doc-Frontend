import { useEffect, useState } from 'react';
import api from '../api/axiosConfig'; 
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/api/appointments/doctor-appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (err) {
      toast.error("Failed to fetch appointments");
    }
  };

  const handleStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      
      // FIX: PATCH ki jagah PUT use kiya aur correct endpoint '/update-status/${id}' diya
      await api.put(`/api/appointments/update-status/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success(`Appointment ${status} successfully`);
      fetchAppointments(); // List update karne ke liye fetch dobara call kiya
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Doctor Dashboard</h1>
      <div className="grid gap-4">
        {appointments.map((appt) => (
          <div key={appt._id} className="bg-white/10 p-6 rounded-xl border border-white/10 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold">Patient: {appt.patient?.name}</h3>
              <p>Date: {new Date(appt.date).toLocaleDateString()} | Time: {appt.slot}</p>
              <p className={`text-yellow-400 capitalize`}>Status: {appt.status}</p>
            </div>
            
            {appt.status === 'pending' && (
              <div className="flex gap-2">
                <button 
                  onClick={() => handleStatus(appt._id, 'approved')} 
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition"
                >
                  Approve
                </button>
                <button 
                  onClick={() => handleStatus(appt._id, 'cancelled')} 
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorDashboard;
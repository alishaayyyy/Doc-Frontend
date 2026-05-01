import { useEffect, useState } from 'react';
import api from '../api/axiosConfig'; // API instance
import { toast } from 'react-toastify';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem('token');
        // Ab base URL automatically use hoga
        const res = await api.get('/api/appointments/my-appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(res.data);
      } catch (err) {
        toast.error("Error loading dashboard");
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Welcome, Alishah! 👋</h1>
      
      {/* Stats Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-xl w-64 mb-8">
        <h2 className="text-lg opacity-80">Total Appointments</h2>
        <p className="text-4xl font-bold">{appointments.length}</p>
      </div>

      {/* Recent Activity Table */}
      <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
      <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Doctor</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.slice(0, 5).map((appt) => (
              <tr key={appt._id} className="border-t border-white/10">
                <td className="p-4">{appt.doctor?.name || "Dr. Unknown"}</td>
                <td className="p-4">{new Date(appt.date).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    appt.status === 'approved' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {appt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {appointments.length === 0 && <p className="p-4 text-gray-400">No recent bookings found.</p>}
      </div>
    </div>
  );
};

export default PatientDashboard;
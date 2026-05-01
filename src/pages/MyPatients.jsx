import { useState, useEffect } from 'react';
import api from '../api/axiosConfig'; // Naya import
import { toast } from 'react-toastify';

const MyPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); 

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const token = localStorage.getItem('token');
      // Ab api instance use ho raha hai
      const res = await api.get('/api/appointments/doctor-appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (Array.isArray(res.data)) {
        setPatients(res.data);
      } else {
        setPatients([]);
      }
      setLoading(false);
    } catch (err) {
      toast.error("Failed to load patients");
      setLoading(false);
      setPatients([]);
    }
  };

  const filteredPatients = patients.filter((p) => {
    if (filter === 'all') return true;
    return p.status?.toLowerCase() === filter;
  });

  if (loading) return <div className="text-white p-8">Loading patients...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">My Patients</h1>

      {/* Filter Buttons UI */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'approved', 'completed', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg capitalize transition ${
              filter === status 
                ? 'bg-blue-600 text-white' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {(!Array.isArray(patients) || patients.length === 0) ? (
        <p className="text-gray-400">No appointments found.</p>
      ) : filteredPatients.length === 0 ? (
        <p className="text-gray-400">No patients found with status: {filter}</p>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="p-4">Patient Name</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPatients.map((p) => (
                <tr key={p._id} className="hover:bg-white/5">
                  <td className="p-4 font-medium">{p.patient?.name || 'Unknown'}</td>
                  <td className="p-4">{new Date(p.date).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      p.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                      p.status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyPatients;
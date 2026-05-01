import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // User ka base path set kar rahe hain (e.g., /patient-dashboard ya /doctor-dashboard)
  const basePath = `/${user?.role}-dashboard`;

  return (
    <div className="w-64 h-screen bg-slate-900/50 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col text-white">
      <h2 className="text-2xl font-bold mb-10 text-blue-400">HealthConnect</h2>
      
      <nav className="space-y-4 flex-grow">
        {/* Dynamic Dashboard Link */}
        <Link to={basePath} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition">Dashboard</Link>
        
        {/* Patient Specific Links */}
        {user?.role === 'patient' && (
          <>
            <Link to={`${basePath}/doctors`} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition">Find Doctors</Link>
            <Link to={`${basePath}/my-appointments`} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition">My Appointments</Link>
          </>
        )}

        {/* Doctor Specific Links */}
        {user?.role === 'doctor' && (
          <Link to={`${basePath}/my-patients`} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition">My Patients</Link>
        )}
      </nav>

      {/* Support Section */}
      <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
        <p className="px-4 text-xs text-gray-500 uppercase">Support</p>
        
        {/* About & FAQs with dynamic path */}
        <Link to={`${basePath}/about`} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition text-sm">About Us</Link>
        <Link to={`${basePath}/faqs`} className="block py-2 px-4 rounded-lg hover:bg-white/10 transition text-sm">FAQs</Link>
        
        <button 
          onClick={handleLogout}
          className="w-full mt-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 font-bold rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
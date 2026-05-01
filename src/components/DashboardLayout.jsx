import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const DashboardLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const basePath = user?.role === 'doctor' ? '/doctor-dashboard' : '/patient-dashboard';

  const linkClass = ({ isActive }) =>
    `flex items-center p-3 rounded-xl transition-all duration-200 ${
      isActive 
        ? 'bg-blue-600/20 text-blue-400 border border-blue-600/50' 
        : 'hover:bg-white/5 text-slate-400 hover:text-white'
    }`;

  return (
    <div className="flex h-screen bg-slate-950 text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900/50 backdrop-blur-2xl border-r border-white/10 p-6 flex flex-col h-screen">
        
        {/* 1. Header & User Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            MediConnect
          </h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">
            {user?.role === 'doctor' ? 'Doctor Portal' : 'Patient Portal'}
          </p>
          <div className="mt-6 p-3 rounded-xl bg-white/5 border border-white/5">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-blue-400">{user?.email}</p>
          </div>
        </div>

        {/* 2. Main Navigation (flex-grow) */}
        <nav className="flex-grow space-y-2">
          {user?.role === 'doctor' ? (
            <>
              <NavLink to="/doctor-dashboard" end className={linkClass}>Dashboard</NavLink>
              <NavLink to="/doctor-dashboard/my-patients" className={linkClass}>My Patients</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/patient-dashboard" end className={linkClass}>Dashboard</NavLink>
              <NavLink to="/patient-dashboard/doctors" className={linkClass}>Find Doctors</NavLink>
              <NavLink to="/patient-dashboard/my-appointments" className={linkClass}>My Appointments</NavLink>
            </>
          )}
        </nav>

        {/* 3. Footer (Support & Logout - Pinned to bottom) */}
        <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold px-3 mb-2">Support</p>
          <NavLink to={`${basePath}/about`} className={linkClass}>About Us</NavLink>
          <NavLink to={`${basePath}/faqs`} className={linkClass}>FAQs</NavLink>
          
          <button 
            onClick={handleLogout} 
            className="w-full mt-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-all duration-200 font-medium"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-950 to-slate-900 p-8">
        <div className="max-w-7xl mx-auto">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
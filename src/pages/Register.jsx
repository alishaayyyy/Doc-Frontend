import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig'; // Naya import
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'patient' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Ab base URL automatically use hoga
      await api.post('/api/auth/register', formData);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Registration Failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 p-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">
        <h2 className="text-3xl font-extrabold text-white mb-8 text-center">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-300" 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
          />
          
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-300" 
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            required 
          />

          {/* Role Selection Dropdown */}
          <select 
            className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          {/* Password Input */}
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-300 pr-12" 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          
          <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition duration-300 transform hover:scale-[1.02]">
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-blue-200">
          Already have an account? <Link to="/login" className="text-white font-bold hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
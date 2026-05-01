import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context & Components
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './components/DashboardLayout';

// Pages
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import DoctorList from './pages/DoctorList';
import MyAppointments from './pages/MyAppointments';
import MyPatients from './pages/MyPatients';
import AboutUs from './pages/AboutUs'; // Import kiya
import FAQs from './pages/FAQs';       // Import kiya

const PrivateRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <Router>
      <ToastContainer theme="dark" position="top-right" autoClose={3000} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Doctor Routes */}
        <Route path="/doctor-dashboard" element={
          <PrivateRoute role="doctor">
            <DashboardLayout />
          </PrivateRoute>
        }>
          <Route index element={<DoctorDashboard />} />
          <Route path="my-patients" element={<MyPatients />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="faqs" element={<FAQs />} />
        </Route>

        {/* Patient Routes */}
        <Route path="/patient-dashboard" element={
          <PrivateRoute role="patient">
            <DashboardLayout />
          </PrivateRoute>
        }>
          <Route index element={<PatientDashboard />} />
          <Route path="my-appointments" element={<MyAppointments />} />
          <Route path="doctors" element={<DoctorList />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="faqs" element={<FAQs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
import 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import LoginPage from './LoginPage';

// Importing our beautiful new dashboard components
import SystemAdminDashboard from './System_Admin/SystemAdminDashboard';
import VerifyAdminDashboard from './Verify_Admin/VerifyAdminDashboard';
import BookingsManagement from './System_Admin/BookingManagement'; // Imported the new bookings page

// IMPORTING THE NEW USER MANAGEMENT PAGE CONTAINER
import UserManagement from './System_Admin/UserManagement'; 
import AdminAnnouncements from './System_Admin/Announcements';

function App() {
  return (
    <Router>
      <Routes>
        {/* Core Screen Mappings */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard Modules Mappings */}
        <Route path="/admin/system" element={<SystemAdminDashboard />} />
        <Route path="/admin/verify" element={<VerifyAdminDashboard />} />
        <Route path="/admin/bookings" element={<BookingsManagement />} /> {/* Added live bookings table route */}
        
        {/* REGISTERED USER DIRECTION MODULE PATH MAP */}
        <Route path="/admin/users" element={<UserManagement />} /> 
        <Route path="/admin/announcements" element={<AdminAnnouncements />} /> 
      </Routes>
    </Router>
  );
}

export default App;
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './pages/AuthPage';
import EventDetailsPage from './pages/EventDetailsPage';
import EventFormPage from './pages/EventFormPage';
import HomePage from './pages/HomePage';
import MyEventsPage from './pages/MyEventsPage';
import OrganizerDashboardPage from './pages/OrganizerDashboardPage';
import ReviewPage from './pages/ReviewPage';

const App = () => (
  <div className="app-shell">
    <Navbar />
    <main className="container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />
        <Route path="/events/:id/review" element={<ProtectedRoute><ReviewPage /></ProtectedRoute>} />
        <Route path="/events/create" element={<ProtectedRoute><EventFormPage mode="create" /></ProtectedRoute>} />
        <Route path="/events/:id/edit" element={<ProtectedRoute><EventFormPage mode="edit" /></ProtectedRoute>} />
        <Route path="/my-events" element={<ProtectedRoute><MyEventsPage /></ProtectedRoute>} />
        <Route path="/organizer-dashboard" element={<ProtectedRoute><OrganizerDashboardPage /></ProtectedRoute>} />
        <Route path="/reviews" element={<ProtectedRoute><ReviewPage /></ProtectedRoute>} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
      </Routes>
    </main>
  </div>
);

export default App;

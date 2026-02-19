import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Planzee</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        {user && <Link to="/events/create">Create Event</Link>}
        {user && <Link to="/my-events">My Events</Link>}
        {user && <Link to="/organizer-dashboard">Dashboard</Link>}
        {user && <Link to="/reviews">Reviews</Link>}
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button type="button" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

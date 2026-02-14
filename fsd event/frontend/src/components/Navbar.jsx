import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">Community Events</Link>
          
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link to="/" className="hover:text-indigo-200">All Events</Link>
                <Link to="/my-events" className="hover:text-indigo-200">My Events</Link>
                <Link to="/create-event" className="hover:text-indigo-200">Create Event</Link>
                <Link to="/organized-events" className="hover:text-indigo-200">My Organized</Link>
                <div className="flex items-center gap-4">
                  <span className="text-sm">Hello, {user.name}</span>
                  <button onClick={handleLogout} className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-indigo-200">Login</Link>
                <Link to="/register" className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

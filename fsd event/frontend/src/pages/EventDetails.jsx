import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsAPI } from '../api';
import { AuthContext } from '../AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    try {
      const { data } = await eventsAPI.getById(id);
      setEvent(data);
    } catch (error) {
      console.error('Failed to load event', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      await eventsAPI.register(id);
      setMessage('Successfully registered!');
      loadEvent();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Registration failed');
    }
  };

  const handleUnregister = async () => {
    try {
      await eventsAPI.unregister(id);
      setMessage('Successfully unregistered!');
      loadEvent();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Unregistration failed');
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!event) return <div className="text-center py-20">Event not found</div>;

  const isFull = event.registered_count >= event.capacity;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {event.image_url && (
          <img src={event.image_url} alt={event.title} className="w-full h-96 object-cover" />
        )}
        
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
          
          <div className="grid grid-cols-2 gap-4 mb-6 text-gray-700">
            <div className="flex items-center gap-2">
              <span className="font-semibold">📅 Date:</span>
              <span>{new Date(event.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">🕐 Time:</span>
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">📍 Location:</span>
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">👥 Capacity:</span>
              <span>{event.registered_count} / {event.capacity}</span>
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <span className="font-semibold">👤 Organizer:</span>
              <span>{event.organizer_name}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">Description</h2>
            <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
          </div>
          
          {message && (
            <div className={`mb-4 p-4 rounded ${message.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}
          
          {user && user.id !== event.organizer_id && (
            <div className="flex gap-4">
              {!isFull ? (
                <button
                  onClick={handleRegister}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium"
                >
                  Register for Event
                </button>
              ) : (
                <button disabled className="bg-gray-400 text-white px-6 py-3 rounded-lg cursor-not-allowed">
                  Event Full
                </button>
              )}
              <button
                onClick={handleUnregister}
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-medium"
              >
                Unregister
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;

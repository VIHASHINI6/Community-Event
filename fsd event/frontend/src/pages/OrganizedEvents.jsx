import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../api';

const OrganizedEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const { data } = await eventsAPI.getMyOrganizedEvents();
      setEvents(data);
    } catch (error) {
      console.error('Failed to load events', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    
    try {
      await eventsAPI.delete(id);
      loadEvents();
    } catch (error) {
      alert('Failed to delete event');
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Organized Events</h1>
      
      {events.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">You haven't organized any events yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                    <div>📅 {new Date(event.date).toLocaleDateString()}</div>
                    <div>🕐 {event.time}</div>
                    <div>📍 {event.location}</div>
                    <div>👥 {event.registered_count} / {event.capacity}</div>
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/events/${event.id}/registrations`}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    View Registrations
                  </Link>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrganizedEvents;

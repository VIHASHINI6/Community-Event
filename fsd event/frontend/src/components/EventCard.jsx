import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      {event.image_url && (
        <img src={event.image_url} alt={event.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{event.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
        
        <div className="space-y-2 text-sm text-gray-700 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">📅</span>
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">🕐</span>
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">📍</span>
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">👥</span>
            <span>{event.registered_count || 0} / {event.capacity}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">By {event.organizer_name}</span>
          <Link 
            to={`/events/${event.id}`}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;

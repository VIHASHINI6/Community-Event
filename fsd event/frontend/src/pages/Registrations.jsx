import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { eventsAPI } from '../api';

const Registrations = () => {
  const { id } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [regRes, eventRes] = await Promise.all([
        eventsAPI.getRegistrations(id),
        eventsAPI.getById(id)
      ]);
      setRegistrations(regRes.data);
      setEvent(eventRes.data);
    } catch (error) {
      console.error('Failed to load data', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">Registrations for {event?.title}</h1>
      <p className="text-gray-600 mb-8">Total Registrations: {registrations.length}</p>
      
      {registrations.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">No registrations yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {registrations.map((reg) => (
                <tr key={reg.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(reg.registered_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Registrations;

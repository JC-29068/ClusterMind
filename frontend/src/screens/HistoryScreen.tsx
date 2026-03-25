import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { BehaviorEvent } from '../../../shared/types';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';

export function HistoryScreen() {
  const [events, setEvents] = useState<BehaviorEvent[]>([]);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id: string) => {
    if(confirm('Delete this event?')) {
      await api.delete(`/events/${id}`);
      fetchEvents();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">History</h1>
        
        {events.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No events logged yet.</p>
        ) : (
          <div className="space-y-4">
            {events.map(event => (
              <div key={event.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{event.mood}</span>
                    <span className="font-semibold text-gray-900">{event.appCategory}</span>
                  </div>
                  <div className="text-sm text-gray-500 flex gap-2">
                    <span>{format(new Date(event.timestamp), 'MMM d, h:mm a')}</span>
                    <span>•</span>
                    <span>{event.sessionDuration} mins</span>
                    <span>•</span>
                    <span>{event.locationType}</span>
                  </div>
                </div>
                <button onClick={() => handleDelete(event.id)} className="text-gray-400 hover:text-red-500 p-2">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

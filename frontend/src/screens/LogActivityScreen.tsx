import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client';

export function LogActivityScreen() {
  const [formData, setFormData] = useState({
    locationType: 'Home',
    appCategory: 'Work / Productivity',
    activityState: 'Sitting',
    sessionDuration: '30',
    mood: '🙂'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.post('/events', formData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      setFormData({ ...formData, sessionDuration: '30' });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Log Activity</h1>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location Type</label>
            <select 
              value={formData.locationType}
              onChange={e => setFormData({...formData, locationType: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Home</option>
              <option>Work</option>
              <option>Commute</option>
              <option>Outside</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Primary App Category</label>
            <select 
              value={formData.appCategory}
              onChange={e => setFormData({...formData, appCategory: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Work / Productivity</option>
              <option>Social Media</option>
              <option>Entertainment</option>
              <option>Messaging</option>
              <option>None</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Physical State</label>
            <div className="grid grid-cols-2 gap-2">
              {['Sitting', 'Walking', 'Moving', 'Resting'].map((state) => (
                <button 
                  key={state} 
                  onClick={() => setFormData({...formData, activityState: state})}
                  className={`py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${formData.activityState === state ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-600'}`}>
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
            <input 
              type="number" 
              value={formData.sessionDuration}
              onChange={(e) => setFormData({...formData, sessionDuration: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mood (Optional)</label>
            <div className="flex justify-between px-2">
              {['😴', '😐', '🙂', '🚀', '🤯'].map((emoji) => (
                <button 
                  key={emoji} 
                  onClick={() => setFormData({...formData, mood: emoji})}
                  className={`text-2xl transition-transform ${formData.mood === emoji ? 'scale-125 bg-gray-100 rounded-full p-1' : 'hover:scale-110'}`}>
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            disabled={loading || success}
            className={`w-full text-white rounded-xl py-4 font-semibold text-lg mt-4 flex items-center justify-center gap-2 transition-all ${success ? 'bg-emerald-500' : 'bg-gray-900 active:scale-95'}`}>
            {success ? <><CheckCircle2 size={20} /> Saved!</> : <><Save size={20} /> Save Event</>}
          </button>
        </div>
      </div>
    </div>
  );
}

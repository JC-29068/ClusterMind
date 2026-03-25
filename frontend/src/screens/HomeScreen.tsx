import React, { useEffect, useState } from 'react';
import { Activity, Sparkles, Clock, Target } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../api/client';
import { BehaviorEvent, Cluster, Insight } from '../../../shared/types';
import { Link } from 'react-router-dom';

export function HomeScreen() {
  const user = useStore(state => state.user);
  const [events, setEvents] = useState<BehaviorEvent[]>([]);
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evRes, clRes, inRes] = await Promise.all([
          api.get('/events'),
          api.get('/clusters'),
          api.get('/insights')
        ]);
        setEvents(evRes.data);
        setClusters(clRes.data);
        setInsights(inRes.data);
      } catch (e) {
        console.error("Failed to fetch home data");
      }
    };
    fetchData();
  }, []);

  const todayEvents = events.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString());
  const totalMinutes = todayEvents.reduce((acc, curr) => acc + Number(curr.sessionDuration), 0);
  const currentMode = clusters.length > 0 ? clusters[0] : null;
  const todayInsight = insights.find(i => i.type === 'daily');

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Good morning, {user?.name?.split(' ')[0] || 'User'}</h1>
          <p className="text-gray-500">Here is your behavioral summary.</p>
        </header>

        {currentMode ? (
          <div className={`bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 mb-6`}>
            <div className="flex items-center gap-2 mb-4 opacity-80">
              <Activity size={20} />
              <span className="text-sm font-medium uppercase tracking-wider">Current Mode</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">{currentMode.name}</h2>
            <div className="w-full bg-white/20 rounded-full h-2 mb-4">
              <div className="bg-white rounded-full h-2 w-[85%]"></div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              {currentMode.description}
            </p>
          </div>
        ) : (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-6 text-center mb-6">
            <p className="text-gray-500 mb-4">Not enough data to detect your current mode.</p>
            <Link to="/log" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium inline-block">Log Activity</Link>
          </div>
        )}

        {todayInsight && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{todayInsight.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {todayInsight.description} {todayInsight.details}
                </p>
              </div>
            </div>
          </div>
        )}

        <h3 className="font-semibold text-gray-900 mb-4 px-1">Today's Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <Clock className="text-blue-500 mb-2" size={24} />
            <div className="text-2xl font-bold text-gray-900">{(totalMinutes / 60).toFixed(1)}h</div>
            <div className="text-xs text-gray-500 font-medium">Total Tracked</div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <Target className="text-emerald-500 mb-2" size={24} />
            <div className="text-2xl font-bold text-gray-900">{clusters.length}</div>
            <div className="text-xs text-gray-500 font-medium">Modes Detected</div>
          </div>
        </div>
      </div>
    </div>
  );
}

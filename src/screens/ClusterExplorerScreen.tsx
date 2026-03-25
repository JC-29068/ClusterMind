import React from 'react';
import { Compass, Clock, Calendar, Activity } from 'lucide-react';

const modes = [
  {
    name: 'Deep Focus',
    freq: '5 times/week',
    avg: '90 mins',
    time: '9 AM - 11 AM',
    desc: 'Low social app usage, consistent physical rest.',
    color: 'bg-blue-500',
    light: 'bg-blue-50',
    text: 'text-blue-600'
  },
  {
    name: 'Social Commute',
    freq: '10 times/week',
    avg: '45 mins',
    time: '8 AM & 5 PM',
    desc: 'High movement, messaging apps active.',
    color: 'bg-purple-500',
    light: 'bg-purple-50',
    text: 'text-purple-600'
  },
  {
    name: 'Late Night Scroll',
    freq: '4 times/week',
    avg: '60 mins',
    time: '11 PM - 12 AM',
    desc: 'Entertainment apps, resting state.',
    color: 'bg-slate-700',
    light: 'bg-slate-100',
    text: 'text-slate-700'
  }
];

export function ClusterExplorerScreen() {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Cluster Explorer</h1>
          <p className="text-gray-500">Your detected behavioral modes.</p>
        </header>

        <div className="space-y-4">
          {modes.map((mode, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 active:scale-[0.98] transition-transform cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full ${mode.color}`} />
                <h2 className="text-xl font-semibold text-gray-900">{mode.name}</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} className={mode.text} />
                  <span>{mode.freq}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={16} className={mode.text} />
                  <span>Avg. {mode.avg}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 col-span-2">
                  <Activity size={16} className={mode.text} />
                  <span>Usually {mode.time}</span>
                </div>
              </div>
              
              <div className={`p-3 rounded-xl ${mode.light} text-sm ${mode.text} font-medium`}>
                {mode.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Activity, Sparkles, Clock, Target } from 'lucide-react';

export function HomeScreen() {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Alex</h1>
          <p className="text-gray-500">Here is your behavioral summary.</p>
        </header>

        {/* Hero Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 mb-6">
          <div className="flex items-center gap-2 mb-4 opacity-80">
            <Activity size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">Current Mode</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">Deep Focus</h2>
          
          <div className="w-full bg-white/20 rounded-full h-2 mb-4">
            <div className="bg-white rounded-full h-2 w-[85%]"></div>
          </div>
          
          <p className="text-blue-100 text-sm leading-relaxed">
            High confidence. This usually happens when social app usage is low and activity is consistent.
          </p>
        </div>

        {/* Key Insight */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-start gap-4">
            <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Today's Insight</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Your focus periods are strongest between 9:00 AM and 11:30 AM. Try to schedule deep work during this window.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <h3 className="font-semibold text-gray-900 mb-4 px-1">Today's Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <Clock className="text-blue-500 mb-2" size={24} />
            <div className="text-2xl font-bold text-gray-900">4.2h</div>
            <div className="text-xs text-gray-500 font-medium">Total Tracked</div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <Target className="text-emerald-500 mb-2" size={24} />
            <div className="text-2xl font-bold text-gray-900">3</div>
            <div className="text-xs text-gray-500 font-medium">Modes Detected</div>
          </div>
        </div>
      </div>
    </div>
  );
}

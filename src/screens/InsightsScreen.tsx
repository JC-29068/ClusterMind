import React from 'react';
import { Lightbulb, TrendingUp, AlertCircle, Zap } from 'lucide-react';

export function InsightsScreen() {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Insights</h1>
          <p className="text-gray-500">AI-generated observations.</p>
        </header>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                <Zap size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Strongest Mode</h3>
            </div>
            <p className="text-gray-800 text-lg mb-2">Your "Deep Focus" mode is highly consistent.</p>
            <p className="text-gray-500 text-sm">It occurs almost exclusively on weekdays between 9 AM and 11 AM, indicating a strong biological or routine-based rhythm.</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-rose-100 p-2 rounded-lg text-rose-600">
                <AlertCircle size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Pattern Shift Detected</h3>
            </div>
            <p className="text-gray-800 text-lg mb-2">Late night scrolling is increasing.</p>
            <p className="text-gray-500 text-sm">Over the past 4 days, your "Late Night Scroll" cluster duration has increased by 25%. Consider setting a digital sunset.</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <TrendingUp size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Weekly Summary</h3>
            </div>
            <p className="text-gray-800 text-lg mb-2">A balanced week overall.</p>
            <p className="text-gray-500 text-sm">You spent approximately 30% of tracked time in Focus, 20% in Commute, and 50% in mixed resting states.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

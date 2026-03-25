import React, { useEffect, useState } from 'react';
import { Lightbulb, TrendingUp, AlertCircle, Zap } from 'lucide-react';
import { api } from '../api/client';
import { Insight } from '../../../shared/types';

export function InsightsScreen() {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    api.get('/insights').then(res => setInsights(res.data)).catch(console.error);
  }, []);

  const getIcon = (type: string, color: string) => {
    const props = { size: 20 };
    switch (type) {
      case 'daily': return <Zap {...props} />;
      case 'alert': return <AlertCircle {...props} />;
      default: return <TrendingUp {...props} />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Insights</h1>
          <p className="text-gray-500">AI-generated observations.</p>
        </header>

        {insights.length === 0 ? (
           <div className="text-center p-8 bg-white rounded-2xl border border-dashed border-gray-300">
             <p className="text-gray-500">No insights generated yet.</p>
           </div>
        ) : (
          <div className="space-y-4">
            {insights.map(insight => (
              <div key={insight.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`bg-${insight.color}-100 p-2 rounded-lg text-${insight.color}-600`}>
                    {getIcon(insight.type, insight.color)}
                  </div>
                  <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                </div>
                <p className="text-gray-800 text-lg mb-2">{insight.description}</p>
                <p className="text-gray-500 text-sm">{insight.details}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

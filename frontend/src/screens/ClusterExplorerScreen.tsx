import React, { useEffect, useState } from 'react';
import { Compass, Clock, Calendar, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Cluster } from '../../../shared/types';

export function ClusterExplorerScreen() {
  const [clusters, setClusters] = useState<Cluster[]>([]);

  useEffect(() => {
    api.get('/clusters').then(res => setClusters(res.data)).catch(console.error);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Cluster Explorer</h1>
          <p className="text-gray-500">Your detected behavioral modes.</p>
        </header>

        {clusters.length === 0 ? (
          <div className="text-center p-8 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">No clusters detected yet. Log more data or load demo data from Profile.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {clusters.map((mode) => (
              <Link to={`/clusters/${mode.id}`} key={mode.id} className="block bg-white rounded-2xl p-5 shadow-sm border border-gray-100 active:scale-[0.98] transition-transform cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-3 h-3 rounded-full ${mode.color}`} />
                  <h2 className="text-xl font-semibold text-gray-900">{mode.name}</h2>
                </div>
                
                <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>{mode.frequency}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    <span>Avg. {mode.avgDuration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 col-span-2">
                    <Activity size={16} />
                    <span>Usually {mode.timeRange}</span>
                  </div>
                </div>
                
                <div className={`p-3 rounded-xl bg-gray-50 text-sm text-gray-700 font-medium`}>
                  {mode.description}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

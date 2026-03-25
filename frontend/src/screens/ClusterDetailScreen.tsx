import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Clock, MapPin } from 'lucide-react';
import { api } from '../api/client';
import { Cluster } from '../../../shared/types';

export function ClusterDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cluster, setCluster] = useState<Cluster | null>(null);

  useEffect(() => {
    api.get(`/clusters/${id}`).then(res => setCluster(res.data)).catch(console.error);
  }, [id]);

  if (!cluster) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 mb-6">
          <ArrowLeft size={20} /> Back
        </button>
        
        <div className={`bg-white rounded-2xl p-6 shadow-sm border-t-4 border-${cluster.color.split('-')[1]}-500 mb-6`}>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{cluster.name}</h1>
          <p className="text-gray-600 mb-6">{cluster.description}</p>
          
          <h3 className="font-semibold text-gray-900 mb-3">Behavioral Traits</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {cluster.traits.map(trait => (
              <span key={trait} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {trait}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-700">
              <Clock className="text-blue-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Peak Time</p>
                <p className="font-medium">{cluster.timeRange}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Activity className="text-emerald-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Frequency</p>
                <p className="font-medium">{cluster.frequency}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

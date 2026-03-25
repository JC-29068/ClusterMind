import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { User, Settings, Shield, Download, LogOut, RefreshCw, Database } from 'lucide-react';
import { api } from '../api/client';

export function ProfileScreen() {
  const { user, logout, resetApp } = useStore();
  const [loading, setLoading] = useState(false);

  const handleLoadDemo = async () => {
    setLoading(true);
    try {
      await api.post('/data/load-demo');
      alert('Demo data loaded! Check Home, Explore, and Insights.');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleResetData = async () => {
    if(confirm('Are you sure you want to delete all your data?')) {
      setLoading(true);
      try {
        await api.post('/data/reset');
        alert('All data cleared.');
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 pb-24">
      <div className="p-6 pt-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Profile</h1>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <User size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-500">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-2 mb-8">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Data Management</h3>
          
          <button onClick={handleLoadDemo} disabled={loading} className="w-full flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 active:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3 text-blue-600">
              <Database size={20} />
              <span className="font-medium">Load Demo Data</span>
            </div>
          </button>
          
          <button onClick={handleResetData} disabled={loading} className="w-full flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 active:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3 text-rose-600">
              <RefreshCw size={20} />
              <span className="font-medium">Clear All Data</span>
            </div>
          </button>
        </div>

        <div className="space-y-2">
          <button 
            onClick={resetApp}
            className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 p-4 rounded-xl font-medium active:bg-gray-200 transition-colors"
          >
            Reset Onboarding
          </button>
          
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 p-4 rounded-xl font-medium active:bg-rose-100 transition-colors"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
        
        <p className="text-center text-gray-400 text-xs mt-8">ClusterMind v1.0.0 MVP</p>
      </div>
    </div>
  );
}

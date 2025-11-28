import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Droplet, ArrowRight, User } from 'lucide-react';
import { useDailyLog } from '../hooks/useDailyLog';
import { BP_DAILY_PROTOCOL, BS_DAILY_PROTOCOL, STORAGE_KEYS } from '../constants';

const Dashboard: React.FC = () => {
  const { getProgress: getBPProgress } = useDailyLog(STORAGE_KEYS.BP_LOG);
  const { getProgress: getBSProgress } = useDailyLog(STORAGE_KEYS.BS_LOG);
  
  const bpProgress = getBPProgress(BP_DAILY_PROTOCOL.length);
  const bsProgress = getBSProgress(BS_DAILY_PROTOCOL.length);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-800">Welcome Back</h1>
        <p className="text-slate-500 mt-1">{today}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* BP Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-lg text-red-600">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-slate-800">{bpProgress}%</span>
          </div>
          <h2 className="text-lg font-bold text-slate-800 mb-2">Blood Pressure</h2>
          <p className="text-slate-500 text-sm mb-6 flex-grow">
            Your daily juicing protocol to support healthy circulation and lower levels.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
            <div 
              className="bg-red-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${bpProgress}%` }}
            ></div>
          </div>
          <Link 
            to="/bp" 
            className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-center flex items-center justify-center gap-2 transition-colors"
          >
            Go to Protocol <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* BS Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
              <Droplet className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-slate-800">{bsProgress}%</span>
          </div>
          <h2 className="text-lg font-bold text-slate-800 mb-2">Blood Sugar</h2>
          <p className="text-slate-500 text-sm mb-6 flex-grow">
            Routine and nutritional choices to stabilize glucose and insulin sensitivity.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${bsProgress}%` }}
            ></div>
          </div>
          <Link 
            to="/bs" 
            className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-center flex items-center justify-center gap-2 transition-colors"
          >
            Go to Routine <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
        
      <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex items-center justify-between">
          <div>
              <h3 className="font-bold text-emerald-800">Your Profile</h3>
              <p className="text-emerald-600 text-sm">Update your targets and stats</p>
          </div>
          <Link to="/profile" className="p-3 bg-white text-emerald-600 rounded-full shadow-sm hover:shadow-md transition-shadow">
              <User className="w-5 h-5" />
          </Link>
      </div>
    </div>
  );
};

export default Dashboard;
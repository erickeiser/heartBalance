import React from 'react';
import { Activity, GlassWater } from 'lucide-react';
import ProtocolCard from '../components/ProtocolCard';
import { useDailyLog } from '../hooks/useDailyLog';
import { BP_DAILY_PROTOCOL, STORAGE_KEYS } from '../constants';

const BloodPressure: React.FC = () => {
  const { toggleItem, isCompleted, getProgress } = useDailyLog(STORAGE_KEYS.BP_LOG);
  const progress = getProgress(BP_DAILY_PROTOCOL.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="text-red-500" />
            BP Protocol
          </h1>
          <p className="text-slate-500 text-sm">Daily Juicing Strategy</p>
        </div>
        <div className="text-right">
           <span className="text-2xl font-bold text-emerald-600">{progress}%</span>
           <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Today</span>
        </div>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div 
          className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="space-y-4">
        {BP_DAILY_PROTOCOL.map((item) => (
          <ProtocolCard
            key={item.id}
            id={item.id}
            time={item.time}
            title={item.name}
            isCompleted={isCompleted(item.id)}
            onToggle={() => toggleItem(item.id)}
            icon={<GlassWater className="w-8 h-8" />}
            description={
              <div>
                <p className="text-slate-600 mb-2">{item.purpose}</p>
                <div className="text-xs bg-slate-100 p-3 rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-500 block mb-1">INGREDIENTS:</span>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {item.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
};

export default BloodPressure;
import React from 'react';
import { Droplet, Utensils, Footprints, Coffee } from 'lucide-react';
import ProtocolCard from '../components/ProtocolCard';
import { useDailyLog } from '../hooks/useDailyLog';
import { BS_DAILY_PROTOCOL, STORAGE_KEYS } from '../constants';
import { BSRoutineItem } from '../types';

const BloodSugar: React.FC = () => {
  const { toggleItem, isCompleted, getProgress } = useDailyLog(STORAGE_KEYS.BS_LOG);
  const progress = getProgress(BS_DAILY_PROTOCOL.length);

  const getIcon = (type: BSRoutineItem['iconType']) => {
    switch (type) {
      case 'food': return <Utensils className="w-8 h-8" />;
      case 'activity': return <Footprints className="w-8 h-8" />;
      case 'drink': return <Coffee className="w-8 h-8" />;
      default: return <Droplet className="w-8 h-8" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Droplet className="text-blue-500" />
            Blood Sugar
          </h1>
          <p className="text-slate-500 text-sm">Routine + Food Protocol</p>
        </div>
        <div className="text-right">
           <span className="text-2xl font-bold text-emerald-600">{progress}%</span>
           <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Today</span>
        </div>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div 
          className="bg-blue-500 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="space-y-4">
        {BS_DAILY_PROTOCOL.map((item) => (
          <ProtocolCard
            key={item.id}
            id={item.id}
            time={item.time}
            title={item.name}
            isCompleted={isCompleted(item.id)}
            onToggle={() => toggleItem(item.id)}
            icon={getIcon(item.iconType)}
            description={item.details}
            tags={[item.iconType.toUpperCase()]}
          />
        ))}
      </div>
    </div>
  );
};

export default BloodSugar;
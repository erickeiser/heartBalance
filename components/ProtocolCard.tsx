import React from 'react';
import { CheckCircle, Circle, Clock, Info } from 'lucide-react';

interface ProtocolCardProps {
  id: string;
  time: string;
  title: string;
  description: string | React.ReactNode;
  isCompleted: boolean;
  onToggle: () => void;
  icon?: React.ReactNode;
  tags?: string[];
}

const ProtocolCard: React.FC<ProtocolCardProps> = ({
  time,
  title,
  description,
  isCompleted,
  onToggle,
  icon,
  tags
}) => {
  return (
    <div 
      onClick={onToggle}
      className={`relative group flex flex-col sm:flex-row gap-4 p-5 rounded-xl border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md ${
        isCompleted 
          ? 'bg-emerald-50 border-emerald-200' 
          : 'bg-white border-slate-200 hover:border-emerald-300'
      }`}
    >
      {/* Checkbox Visual */}
      <div className="flex-shrink-0 pt-1">
        {isCompleted ? (
          <CheckCircle className="w-8 h-8 text-emerald-500 fill-emerald-100" />
        ) : (
          <Circle className="w-8 h-8 text-slate-300 group-hover:text-emerald-400" />
        )}
      </div>

      {/* Content */}
      <div className="flex-grow">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-1 uppercase tracking-wide">
          <Clock className="w-3 h-3" />
          {time}
        </div>
        
        <h3 className={`text-lg font-bold mb-2 ${isCompleted ? 'text-emerald-800 line-through decoration-emerald-500/30' : 'text-slate-800'}`}>
          {title}
        </h3>

        <div className={`text-sm leading-relaxed ${isCompleted ? 'text-emerald-700/70' : 'text-slate-600'}`}>
          {description}
        </div>

        {tags && tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                    <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                        {tag}
                    </span>
                ))}
            </div>
        )}
      </div>

      {/* Optional Side Icon */}
      {icon && (
        <div className="hidden sm:flex flex-shrink-0 items-center justify-center w-12 text-slate-300 opacity-50">
          {icon}
        </div>
      )}
    </div>
  );
};

export default ProtocolCard;
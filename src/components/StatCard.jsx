import React from 'react';
import { ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, color }) => {
  
  // Dynamic color styles based on color prop
  const colorMaps = {
    purple: {
      bg: 'bg-purple-50',
      icon: 'text-purple-600 border-purple-100',
    },
    blue: {
      bg: 'bg-blue-50',
      icon: 'text-blue-600 border-blue-100',
    },
    green: {
      bg: 'bg-green-50',
      icon: 'text-green-600 border-green-100',
    },
    orange: {
      bg: 'bg-orange-50',
      icon: 'text-orange-600 border-orange-100',
    },
    teal: {
      bg: 'bg-teal-50',
      icon: 'text-teal-600 border-teal-100',
    },
    pink: {
      bg: 'bg-pink-50',
      icon: 'text-pink-600 border-pink-100',
    }
  };

  const activeColor = colorMaps[color] || colorMaps.blue;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-36">
      
      {/* Top Section: Icon & Value */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            {value}
          </h3>
        </div>
        
        {/* Icon Container */}
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl border shadow-sm ${activeColor.bg} ${activeColor.icon}`}>
          <Icon className="h-5.5 w-5.5" />
        </div>
      </div>

      {/* Bottom Section: Trend Indicator */}
      <div className="pt-3 border-t border-slate-50 mt-auto">
        {trend.type === 'up' && (
          <div className="flex items-center gap-1 text-[11px] font-bold text-green-600">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-green-50 ring-1 ring-green-100">
              <ArrowUpRight className="h-3 w-3" />
            </div>
            <span>{trend.value}</span>
          </div>
        )}

        {trend.type === 'down' && (
          <div className="flex items-center gap-1 text-[11px] font-bold text-red-500">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-red-50 ring-1 ring-red-100">
              <ArrowDownRight className="h-3 w-3" />
            </div>
            <span>{trend.value}</span>
          </div>
        )}

        {trend.type === 'action' && (
          <button className="flex items-center gap-0.5 text-[11px] font-bold text-blue-600 hover:text-blue-700 transition-colors">
            <span>{trend.value}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

    </div>
  );
};

export default StatCard;

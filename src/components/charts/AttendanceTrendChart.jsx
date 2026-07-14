import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

const AttendanceTrendChart = ({ data }) => {
  const [showInfo, setShowInfo] = React.useState(false);
  const cardRef = React.useRef(null);

  React.useEffect(() => {
    if (!showInfo) return;
    const handleOutsideClick = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setShowInfo(false);
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('click', handleOutsideClick);
    }, 10);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [showInfo]);

  return (
    <div ref={cardRef} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm flex flex-col h-[400px]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5 text-slate-800 font-bold text-sm">
          <span>4. Weekly Attendance Trend</span>
          <button 
            onClick={() => setShowInfo(true)}
            className="text-slate-400 hover:text-slate-650 cursor-pointer"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
        <div className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
          This Week
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        {showInfo && (
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs text-white p-6 rounded-2xl flex flex-col justify-between z-20 animate-in fade-in duration-200">
            <div>
              <h4 className="font-bold text-sm mb-2.5 text-blue-400">About Attendance Trend</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                This line chart monitors daily student attendance trends (Monday through Sunday) for the selected filter criteria.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed font-medium mt-2">
                It plots the aggregate presence percentage to help administrators identify specific week-day attendance drops or overall seasonal variations.
              </p>
            </div>
            <button 
              onClick={() => setShowInfo(false)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-xl border border-slate-700 transition-colors cursor-pointer self-end"
            >
              Close
            </button>
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 15, right: 15, left: -20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={500}
              tickLine={false} 
              axisLine={false} 
              dy={10}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={500}
              tickLine={false} 
              axisLine={false} 
              dx={-5}
              domain={[70, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '12px', 
                border: '1px solid #f1f5f9', 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
              }}
              formatter={(value) => [`${value}%`, 'Attendance']}
              labelClassName="font-bold text-slate-700 text-xs"
              itemStyle={{ fontSize: '11px', fontWeight: 500 }}
            />
            {/* Smooth Blue Line with Active Dots */}
            <Line 
              type="monotone" 
              dataKey="attendance" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 2, stroke: '#3b82f6', fill: '#ffffff' }}
              activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default AttendanceTrendChart;

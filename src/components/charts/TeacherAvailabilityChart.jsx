import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

const TeacherAvailabilityChart = ({ data }) => {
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
          <span>1. Teacher Availability Chart</span>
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

      {/* Chart */}
      <div className="flex-1 min-h-0 relative">
        {showInfo && (
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs text-white p-6 rounded-2xl flex flex-col justify-between z-20 animate-in fade-in duration-200">
            <div>
              <h4 className="font-bold text-sm mb-2.5 text-blue-400">About Teacher Availability Chart</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                This stacked bar chart compares teacher schedules by showing the breakdown of slot allocations for each teacher:
              </p>
              <ul className="text-xs text-slate-300 list-disc list-inside mt-2.5 space-y-1 font-medium pl-1">
                <li><span className="text-green-400 font-bold">Available</span>: Unbooked open teaching slots.</li>
                <li><span className="text-blue-400 font-bold">Booked</span>: Slots currently scheduled with students.</li>
                <li><span className="text-orange-400 font-bold">Leave</span>: Slots blocked out due to teacher leave.</li>
              </ul>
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
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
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
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '12px', 
                border: '1px solid #f1f5f9', 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
              }}
              labelClassName="font-bold text-slate-700 text-xs"
              itemStyle={{ fontSize: '11px', fontWeight: 500 }}
            />
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', fontWeight: 600, color: '#64748b' }}
            />
            {/* Stacked Bars with Colors matching image: Available (Green), Booked (Blue), Leave (Orange) */}
            <Bar dataKey="Available" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={28} />
            <Bar dataKey="Booked" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Leave" stackId="a" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default TeacherAvailabilityChart;

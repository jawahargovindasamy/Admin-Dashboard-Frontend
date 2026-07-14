import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

const CourseEnrollmentChart = ({ data }) => {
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
          <span>3. Course-wise Student Enrollment</span>
          <button 
            onClick={() => setShowInfo(true)}
            className="text-slate-400 hover:text-slate-650 cursor-pointer"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
        <div className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
          All Courses
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        {showInfo && (
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs text-white p-6 rounded-2xl flex flex-col justify-between z-20 animate-in fade-in duration-200">
            <div>
              <h4 className="font-bold text-sm mb-2.5 text-blue-400">About Course-wise Enrollment</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                This horizontal bar chart displays the student volume per course. It maps student enrollment across standard courses (Basic Phonics, Advanced Phonics, Creative Writing, Public Speaking, Grammar, and Reading Skills).
              </p>
              <p className="text-xs text-slate-300 leading-relaxed font-medium mt-2">
                Admins can use this data to identify which courses have high enrollment and allocate resources accordingly.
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
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 10, right: 20, left: 30, bottom: 15 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis 
              type="number" 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={500}
              tickLine={false} 
              axisLine={false} 
              dy={5}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              stroke="#475569" 
              fontSize={10} 
              fontWeight={600}
              tickLine={false} 
              axisLine={false} 
              dx={-5}
              width={100}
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
            {/* Purple Bar with rounded corners on right */}
            <Bar 
              dataKey="students" 
              fill="#8b5cf6" 
              radius={[0, 8, 8, 0]} 
              barSize={16} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default CourseEnrollmentChart;

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Sector } from 'recharts';
import { Info } from 'lucide-react';

const COLORS = ['#10b981', '#f59e0b', '#ef4444']; // Submitted (Green), Pending (Yellow), Late (Red)

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 text-white px-3 py-2 rounded-xl shadow-lg text-[11px] font-bold border border-slate-850">
        {data.name} {data.percentage}%({data.value})
      </div>
    );
  }
  return null;
};

// Render active slice slightly larger (6px offset) on hover
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={innerRadius}
      outerRadius={outerRadius + 6}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
    />
  );
};

const AssignmentSubmissionChart = ({ chartData }) => {
  const { data, total } = chartData;
  const [activeIndex, setActiveIndex] = React.useState(-1);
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
          <span>2. Student Assignment Submission</span>
          <button 
            onClick={() => setShowInfo(true)}
            className="text-slate-400 hover:text-slate-650 cursor-pointer"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 min-h-0 relative">
        {showInfo && (
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs text-white p-6 rounded-2xl flex flex-col justify-between z-20 animate-in fade-in duration-200">
            <div>
              <h4 className="font-bold text-sm mb-2.5 text-blue-400">About Assignment Submissions</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                This doughnut chart visualizes the distribution of student assignment statuses:
              </p>
              <ul className="text-xs text-slate-300 list-disc list-inside mt-2.5 space-y-1 font-medium pl-1">
                <li><span className="text-green-400 font-bold">Submitted</span>: Handed in on time.</li>
                <li><span className="text-yellow-400 font-bold">Pending</span>: Not yet submitted (before due date).</li>
                <li><span className="text-red-400 font-bold">Late Submission</span>: Handed in after the deadline.</li>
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
        
        {/* Pie/Doughnut Chart Container */}
        <div className="relative w-48 h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]} 
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(-1)}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Central text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</span>
            <span className="text-2xl font-extrabold text-slate-800 leading-tight">{total}</span>
            <span className="text-[9px] font-semibold text-slate-400">Assignments</span>
          </div>
        </div>

        {/* Legend List */}
        <div className="flex-1 w-full space-y-3 px-2 sm:px-4">
          {data.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between border-b border-slate-50 pb-2">
              <div className="flex items-center gap-2">
                <div 
                  className="h-2.5 w-2.5 rounded-full" 
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-xs font-semibold text-slate-500">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-extrabold text-slate-700">{item.percentage}%</span>
                <span className="text-[10px] font-medium text-slate-400 ml-1.5">({item.value})</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default AssignmentSubmissionChart;

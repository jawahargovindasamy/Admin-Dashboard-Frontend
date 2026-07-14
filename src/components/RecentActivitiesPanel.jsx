import React, { useState } from 'react';
import { 
  Calendar, 
  FileText, 
  GraduationCap, 
  XCircle, 
  CheckSquare,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RecentActivitiesPanel = ({ activities }) => {
  const { getAuthHeaders } = useAuth();
  const [showAllModal, setShowAllModal] = useState(false);
  const [allActivities, setAllActivities] = useState([]);
  const [modalLoading, setModalLoading] = useState(false);

  const handleViewAll = async () => {
    setShowAllModal(true);
    setModalLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/dashboard/activities?limit=100', {
        headers: getAuthHeaders()
      });
      if (response.ok) {
        const data = await response.json();
        setAllActivities(data);
      }
    } catch (err) {
      console.error('Error fetching all activities:', err);
    } finally {
      setModalLoading(false);
    }
  };
  
  // Helper to format activity timestamps relative to simulated today (2026-07-14)
  const formatActivityTime = (timestampStr) => {
    const today = new Date('2026-07-14T00:00:00Z');
    const activityDate = new Date(timestampStr);
    
    // Check if same day
    const isToday = today.getUTCFullYear() === activityDate.getUTCFullYear() &&
                    today.getUTCMonth() === activityDate.getUTCMonth() &&
                    today.getUTCDate() === activityDate.getUTCDate();
                    
    // Check if yesterday
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const isYesterday = yesterday.getUTCFullYear() === activityDate.getUTCFullYear() &&
                        yesterday.getUTCMonth() === activityDate.getUTCMonth() &&
                        yesterday.getUTCDate() === activityDate.getUTCDate();

    if (isToday) {
      return activityDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC'
      });
    } else if (isYesterday) {
      return 'Yesterday';
    } else {
      return activityDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      });
    }
  };

  // Helper to return visual icon + color based on activity type
  const getActivityIcon = (type) => {
    switch (type) {
      case 'booking':
        return {
          icon: Calendar,
          bg: 'bg-blue-50 border-blue-100',
          color: 'text-blue-600'
        };
      case 'submission':
        return {
          icon: FileText,
          bg: 'bg-indigo-50 border-indigo-100',
          color: 'text-indigo-600'
        };
      case 'enrollment':
        return {
          icon: GraduationCap,
          bg: 'bg-purple-50 border-purple-100',
          color: 'text-purple-600'
        };
      case 'cancellation':
        return {
          icon: XCircle,
          bg: 'bg-orange-50 border-orange-100',
          color: 'text-orange-600'
        };
      case 'attendance':
        return {
          icon: CheckSquare,
          bg: 'bg-teal-50 border-teal-100',
          color: 'text-teal-600'
        };
      default:
        return {
          icon: FileText,
          bg: 'bg-slate-50 border-slate-100',
          color: 'text-slate-600'
        };
    }
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm flex flex-col h-[400px]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-50 pb-4 mb-3">
          <h3 className="text-slate-800 font-extrabold text-sm">Recent Activities</h3>
          <button 
            onClick={handleViewAll}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        {/* Table Headers */}
        <div className="grid grid-cols-12 text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 bg-slate-50 rounded-lg mb-2">
          <div className="col-span-6 sm:col-span-7">Activity</div>
          <div className="col-span-3">By</div>
          <div className="col-span-3 sm:col-span-2 text-right">Time</div>
        </div>

        {/* Activities List */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {activities.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs font-medium text-slate-400">
              No activities matching filters
            </div>
          ) : (
            activities.slice(0, 5).map((act) => {
              const visual = getActivityIcon(act.type);
              const Icon = visual.icon;
              
              return (
                <div 
                  key={act._id || act.activity} 
                  className="grid grid-cols-12 items-center gap-2 rounded-xl p-2 hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                >
                  
                  {/* Activity & Icon */}
                  <div className="col-span-6 sm:col-span-7 flex items-center gap-3.5 min-w-0">
                    <div className={`flex h-8.5 w-8.5 flex-shrink-0 items-center justify-center rounded-lg border shadow-sm ${visual.bg} ${visual.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700 truncate leading-snug">
                      {act.activity}
                    </span>
                  </div>

                  {/* Performed By */}
                  <div className="col-span-3">
                    <span className="text-xs font-bold text-slate-500 truncate block">
                      {act.performedBy}
                    </span>
                  </div>

                  {/* Date / Time */}
                  <div className="col-span-3 sm:col-span-2 text-right">
                    <span className="text-xs font-medium text-slate-400">
                      {formatActivityTime(act.timestamp)}
                    </span>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>

      {/* Modal Dialog for View All Audit Logs */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-2xl max-w-2xl w-full flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-slate-800 font-extrabold text-base">System Audit Log History</h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Showing up to 100 recent actions across your LMS platform</p>
              </div>
              <button 
                onClick={() => setShowAllModal(false)}
                className="rounded-xl p-1.5 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors border border-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            {modalLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12">
                <div className="h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs font-semibold text-slate-400 animate-pulse">Loading audit history...</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
                {allActivities.length === 0 ? (
                  <div className="text-center p-12 text-xs font-semibold text-slate-400">
                    No logs found.
                  </div>
                ) : (
                  allActivities.map((act, index) => {
                    const visual = getActivityIcon(act.type);
                    const Icon = visual.icon;
                    return (
                      <div 
                        key={act._id || index} 
                        className="grid grid-cols-12 items-center gap-2 rounded-xl p-2 hover:bg-slate-50 transition-colors border border-slate-100/50 bg-slate-50/20"
                      >
                        <div className="col-span-7 flex items-center gap-3.5 min-w-0">
                          <div className={`flex h-8.5 w-8.5 flex-shrink-0 items-center justify-center rounded-lg border shadow-sm ${visual.bg} ${visual.color}`}>
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 truncate leading-snug">
                            {act.activity}
                          </span>
                        </div>
                        <div className="col-span-3">
                          <span className="text-xs font-bold text-slate-500 truncate block">
                            {act.performedBy}
                          </span>
                        </div>
                        <div className="col-span-2 text-right">
                          <span className="text-xs font-medium text-slate-400">
                            {formatActivityTime(act.timestamp)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Modal Footer */}
            <div className="border-t border-slate-100 pt-4 mt-4 text-right">
              <button
                onClick={() => setShowAllModal(false)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl text-xs font-bold transition-colors cursor-pointer"
              >
                Close Audit Log
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default RecentActivitiesPanel;

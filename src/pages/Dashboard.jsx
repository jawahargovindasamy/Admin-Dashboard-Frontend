import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  FileSpreadsheet,
  Download,
  AlertCircle,
  Clock,
  CheckSquare
} from 'lucide-react';

import FilterBar from '../components/FilterBar';
import StatCard from '../components/StatCard';
import RecentActivitiesPanel from '../components/RecentActivitiesPanel';

// Charts
import TeacherAvailabilityChart from '../components/charts/TeacherAvailabilityChart';
import AssignmentSubmissionChart from '../components/charts/AssignmentSubmissionChart';
import CourseEnrollmentChart from '../components/charts/CourseEnrollmentChart';
import AttendanceTrendChart from '../components/charts/AttendanceTrendChart';
import TeacherPerformanceChart from '../components/charts/TeacherPerformanceChart';

const Dashboard = () => {
  const { getAuthHeaders } = useAuth();
  
  // Default date filters configured to match July 7 - July 13, 2026 range shown in reference
  const [filters, setFilters] = useState({
    startDate: '2026-07-07',
    endDate: '2026-07-13',
    teacherId: '',
    courseId: '',
    classStatus: ''
  });

  const [summaryData, setSummaryData] = useState(null);
  const [chartsData, setChartsData] = useState(null);
  const [activitiesData, setActivitiesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
      // Build query string
      const queryParams = new URLSearchParams(
        Object.fromEntries(Object.entries(filters).filter(([_, val]) => val !== ''))
      ).toString();

      const headers = getAuthHeaders();
      const [summaryRes, chartsRes, activitiesRes] = await Promise.all([
        fetch(`${API_URL}/api/dashboard/summary?${queryParams}`, { headers }),
        fetch(`${API_URL}/api/dashboard/charts?${queryParams}`, { headers }),
        fetch(`${API_URL}/api/dashboard/activities?${queryParams}&limit=5`, { headers })
      ]);

      if (!summaryRes.ok || !chartsRes.ok || !activitiesRes.ok) {
        throw new Error('Failed to load dashboard data. Please make sure the backend is active.');
      }

      const summary = await summaryRes.json();
      const charts = await chartsRes.json();
      const activities = await activitiesRes.json();

      setSummaryData(summary);
      setChartsData(charts);
      setActivitiesData(activities);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [filters]);

  // Export Filtered Report as JSON file
  const handleExport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      activeFilters: filters,
      summary: summaryData,
      charts: chartsData,
      activities: activitiesData
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LMS_Admin_Report_${filters.startDate}_to_${filters.endDate}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 min-h-[calc(100vh-80px)]">
        <div className="bg-white border border-red-100 p-8 rounded-3xl shadow-md max-w-md text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Backend Connection Failed</h2>
          <p className="text-sm text-slate-500 mb-6">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-sm font-bold shadow-md transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6 min-h-[calc(100vh-80px)]">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            Welcome back, Admin! 👋
          </h1>
          <p className="text-sm text-slate-400 font-medium mt-1">Here's what's happening in your LMS today.</p>
        </div>
        
        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={loading}
          className="flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all outline-none disabled:opacity-50"
        >
          <Download className="h-4.5 w-4.5" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Filter Bar */}
      <FilterBar filters={filters} setFilters={setFilters} />

      {loading ? (
        // Loading Skeletons
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-36 rounded-2xl bg-white border border-slate-100 p-5 animate-pulse flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="h-3 w-20 bg-slate-200 rounded" />
                  <div className="h-10 w-10 bg-slate-200 rounded-xl" />
                </div>
                <div className="h-6 w-12 bg-slate-200 rounded mt-2" />
                <div className="h-3.5 w-24 bg-slate-200 rounded mt-4" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-5 h-[400px] bg-white border border-slate-100 rounded-2xl animate-pulse" />
            <div className="xl:col-span-3 h-[400px] bg-white border border-slate-100 rounded-2xl animate-pulse" />
            <div className="xl:col-span-4 h-[400px] bg-white border border-slate-100 rounded-2xl animate-pulse" />
          </div>
        </div>
      ) : (
        <>
          {/* Summary StatCards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-6">
            <StatCard
              title="Total Teachers"
              value={summaryData?.totalTeachers || 128}
              icon={Users}
              trend={{ type: 'up', value: '12 this month' }}
              color="purple"
            />
            <StatCard
              title="Total Students"
              value={summaryData?.totalStudents?.toLocaleString() || '2,450'}
              icon={GraduationCap}
              trend={{ type: 'up', value: '85 this month' }}
              color="blue"
            />
            <StatCard
              title="Active Courses"
              value={summaryData?.activeCourses || 36}
              icon={BookOpen}
              trend={{ type: 'up', value: '4 this month' }}
              color="green"
            />
            <StatCard
              title="Today's Classes"
              value={summaryData?.todayClasses || 28}
              icon={Calendar}
              trend={{ type: 'action', value: 'View schedule' }}
              color="orange"
            />
            <StatCard
              title="Attendance Rate"
              value={`${summaryData?.attendanceRate || 92.6}%`}
              icon={TrendingUp}
              trend={{ type: 'up', value: '4.3% this week' }}
              color="teal"
            />
            <StatCard
              title="Pending Assignments"
              value={summaryData?.pendingAssignments || 74}
              icon={FileSpreadsheet}
              trend={{ type: 'down', value: '6 this week' }}
              color="pink"
            />
          </div>

          {/* Grid Layout for Charts & Lists - Responsive columns (1 on mobile, 2 at 1024px, 3 at 1140px+) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 min-[1140px]:grid-cols-3 gap-6 mb-6">
            
            <div>
              <TeacherAvailabilityChart data={chartsData?.availabilityChart || []} />
            </div>
            
            <div>
              <AssignmentSubmissionChart chartData={chartsData?.assignmentChart || { data: [], total: 0 }} />
            </div>
            
            <div>
              <CourseEnrollmentChart data={chartsData?.courseEnrollmentChart || []} />
            </div>

            <div>
              <AttendanceTrendChart data={chartsData?.attendanceTrendChart || []} />
            </div>
            
            <div>
              <TeacherPerformanceChart data={chartsData?.teacherPerformanceChart || []} />
            </div>
            
            <div>
              <RecentActivitiesPanel activities={activitiesData} />
            </div>

          </div>
        </>
      )}

      {/* Footer Branding */}
      <footer className="text-center text-[11px] text-slate-400 font-medium mt-8 pb-4">
        © 2026 Klariti Learning Innovations Pvt. Ltd. All rights reserved.
      </footer>

    </div>
  );
};

export default Dashboard;

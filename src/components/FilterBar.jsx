import React, { useState, useEffect } from 'react';
import { Filter, Calendar, Users, BookOpen, Clock, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FilterBar = ({ filters, setFilters }) => {
  const { getAuthHeaders } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      try {
        const headers = getAuthHeaders();
        const [teachersRes, coursesRes] = await Promise.all([
          fetch(`${API_URL}/api/teachers`, { headers }),
          fetch(`${API_URL}/api/courses`, { headers })
        ]);

        if (teachersRes.ok && coursesRes.ok) {
          const teachersData = await teachersRes.json();
          const coursesData = await coursesRes.json();
          setTeachers(teachersData);
          setCourses(coursesData);
        }
      } catch (err) {
        console.error('Error fetching filter options:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilterOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleReset = () => {
    setFilters({
      startDate: '2026-07-07', // Set default week July 7 - July 13, 2026
      endDate: '2026-07-13',
      teacherId: '',
      courseId: '',
      classStatus: ''
    });
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm mb-6">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold text-base">
        <Filter className="h-5 w-5 text-blue-500" />
        <h3>Filter Statistics & Analytics</h3>
      </div>

      {/* Filter Inputs Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 items-end">
        
        {/* Start Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none transition-all focus:border-blue-500 focus:bg-white"
          />
        </div>

        {/* End Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> End Date
          </label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none transition-all focus:border-blue-500 focus:bg-white"
          />
        </div>

        {/* Teacher Selection */}
        <div className="space-y-1.5 col-span-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> Teacher
          </label>
          <select
            name="teacherId"
            value={filters.teacherId}
            onChange={handleChange}
            disabled={loading}
            className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-50"
          >
            <option value="">All Teachers</option>
            {teachers.map(t => (
              <option key={t._id} value={t._id}>{t.name}</option>
            ))}
          </select>
        </div>

        {/* Course Selection */}
        <div className="space-y-1.5 col-span-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> Course
          </label>
          <select
            name="courseId"
            value={filters.courseId}
            onChange={handleChange}
            disabled={loading}
            className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none transition-all focus:border-blue-500 focus:bg-white disabled:opacity-50"
          >
            <option value="">All Courses</option>
            {courses.map(c => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Class Status Selection */}
        <div className="space-y-1.5 col-span-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> Class Status
          </label>
          <select
            name="classStatus"
            value={filters.classStatus}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 outline-none transition-all focus:border-blue-500 focus:bg-white"
          >
            <option value="">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Reset Button */}
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <button
            onClick={handleReset}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 outline-none transition-all focus:ring-2 focus:ring-slate-100 shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
            <span>Reset Filters</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FilterBar;

import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const UnauthorizedPage: React.FC = () => {
  const { role } = useAuth();

  const getDashboardPath = () => {
    if (role === 'doctor') return '/doctor';
    if (role === 'patient') return '/patient';
    if (role === 'admin') return '/admin';
    return '/auth';
  };

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
      <div className="w-16 h-16 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center mb-6 shadow-md">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        403 - Authorization Required
      </h1>

      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
        Your current account role (<span className="font-bold uppercase text-slate-800 dark:text-slate-200">{role || 'Unauthenticated'}</span>) is not permitted to access this portal section.
      </p>

      <div className="flex items-center gap-3 mt-6">
        <Link
          to={getDashboardPath()}
          className="px-4 py-2.5 bg-[#2563EB] text-white text-xs font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Return to Authorized Portal</span>
        </Link>
        <Link
          to="/auth"
          className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Switch Account</span>
        </Link>
      </div>
    </div>
  );
};

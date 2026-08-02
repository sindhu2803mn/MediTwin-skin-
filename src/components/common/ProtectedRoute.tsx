import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Activity, ShieldAlert } from 'lucide-react';

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const { currentUser, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-2xl flex items-center justify-center shadow-lg animate-pulse mb-4">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
          Authenticating MediTwin Session...
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Verifying security credentials and retrieving digital twin profile
        </p>
      </div>
    );
  }

  if (!currentUser || !role) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(role)) {
    // Redirect to user's authorized portal based on active role
    if (role === 'doctor') {
      return <Navigate to="/doctor" replace />;
    } else if (role === 'patient') {
      return <Navigate to="/patient" replace />;
    } else if (role === 'admin') {
      return <Navigate to="/admin" replace />;
    }

    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Access Restricted</h2>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
          Your account role (<span className="font-semibold uppercase">{role}</span>) does not have authorization to view this section.
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

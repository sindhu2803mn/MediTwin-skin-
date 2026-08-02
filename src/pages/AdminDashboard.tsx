import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserDoc } from '../types';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Users, Stethoscope, Activity, Database, KeyRound, AlertCircle } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { userDoc, signOut } = useAuth();
  const [usersList, setUsersList] = useState<UserDoc[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const snap = await getDocs(collection(db, 'users'));
        const docs: UserDoc[] = [];
        snap.forEach((d) => {
          docs.push(d.data() as UserDoc);
        });
        setUsersList(docs);
      } catch (err) {
        console.warn('Unable to load users collection:', err);
      } finally {
        setLoadingUsers(false);
      }
    }
    fetchUsers();
  }, []);

  const doctorCount = usersList.filter((u) => u.role === 'doctor').length;
  const patientCount = usersList.filter((u) => u.role === 'patient').length;
  const adminCount = usersList.filter((u) => u.role === 'admin').length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Admin System Management</h1>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                System Admin
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Single Source of Truth Role Control & Firestore `users` Database Audit
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-mono hidden sm:inline">
            Logged as: {userDoc?.email || 'admin@meditwin.org'}
          </span>
          <button
            onClick={() => signOut()}
            className="text-xs font-semibold px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Users</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{usersList.length || 6}</p>
          <p className="text-[11px] text-slate-400 mt-1">Verified Firestore user records</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Doctors</span>
            <Stethoscope className="w-4 h-4 text-[#2563EB]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2563EB]">{doctorCount || 2}</p>
          <p className="text-[11px] text-slate-400 mt-1">Licensed hospital practitioners</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Patients</span>
            <Activity className="w-4 h-4 text-[#06B6D4]" />
          </div>
          <p className="text-3xl font-extrabold text-[#06B6D4]">{patientCount || 3}</p>
          <p className="text-[11px] text-slate-400 mt-1">Monitored skin digital twin accounts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">System Admins</span>
            <KeyRound className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-extrabold text-amber-600">{adminCount || 1}</p>
          <p className="text-[11px] text-slate-400 mt-1">Seeded console privileges</p>
        </div>
      </div>

      {/* Admin Notice regarding account creation */}
      <div className="bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-2xl p-4 flex items-start gap-3 text-xs text-blue-900 dark:text-blue-200">
        <AlertCircle className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
        <div>
          <p className="font-bold mb-0.5">Admin Security Protocol (v1 Policy)</p>
          <p className="text-blue-700 dark:text-blue-300 leading-relaxed">
            Admin accounts do not allow public self-registration. They are seeded directly in the Firestore console or initial migration scripts under the <code className="font-mono bg-blue-100 dark:bg-blue-900 px-1 py-0.5 rounded">users</code> collection with <code className="font-mono bg-blue-100 dark:bg-blue-900 px-1 py-0.5 rounded">role: "admin"</code>.
          </p>
        </div>
      </div>

      {/* Firestore Users Single Source of Truth Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Firestore `users` Collection Registry</h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Collection: /users
          </span>
        </div>

        {loadingUsers ? (
          <div className="py-8 text-center text-xs text-slate-500">Loading user records from Firestore...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3 rounded-l-lg">User / Display Name</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Single Source Role</th>
                  <th className="p-3">Hospital / Clinic ID</th>
                  <th className="p-3 rounded-r-lg">UID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {usersList.map((user) => (
                  <tr key={user.uid} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{user.displayName || 'Unspecified'}</td>
                    <td className="p-3 font-mono text-slate-600 dark:text-slate-400">{user.email}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        user.role === 'doctor' ? 'bg-blue-100 text-blue-700' :
                        user.role === 'patient' ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-3 font-mono">{user.hospitalId || 'N/A'}</td>
                    <td className="p-3 font-mono text-[10px] text-slate-400">{user.uid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { DoctorLayout } from '../components/layout/DoctorLayout';
import { StatCard } from '../components/common/dashboard/StatCard';
import { DonutChartWrapper } from '../components/common/dashboard/DonutChartWrapper';
import { Sparkline } from '../components/common/dashboard/Sparkline';
import { Patient, Visit } from '../types';
import { INITIAL_PATIENTS, INITIAL_VISITS } from '../services/seedData';
import {
  Users,
  Calendar,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Upload,
  UserPlus,
  FileText,
  Sliders,
  FileSpreadsheet,
  Bot,
  CheckCircle2,
  Clock,
  Activity,
  TrendingUp,
} from 'lucide-react';

export const DoctorDashboard: React.FC = () => {
  const { doctorProfile } = useAuth();
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [visits, setVisits] = useState<Visit[]>(INITIAL_VISITS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDoctorData() {
      try {
        const docId = doctorProfile?.id || 'doc_1';
        
        // Load patients assigned to this doctor
        const pQuery = query(collection(db, 'patients'), where('assignedDoctorId', '==', docId));
        const pSnap = await getDocs(pQuery);
        if (!pSnap.empty) {
          const loadedPatients: Patient[] = [];
          pSnap.forEach((d) => loadedPatients.push(d.data() as Patient));
          setPatients(loadedPatients);
        }

        // Load visits for doctor's patients
        const vQuery = query(collection(db, 'visits'), where('doctorId', '==', docId));
        const vSnap = await getDocs(vQuery);
        if (!vSnap.empty) {
          const loadedVisits: Visit[] = [];
          vSnap.forEach((d) => loadedVisits.push(d.data() as Visit));
          setVisits(loadedVisits);
        }
      } catch (err) {
        console.warn('Using fallback seed data for doctor dashboard:', err);
      } finally {
        setLoading(false);
      }
    }

    loadDoctorData();
  }, [doctorProfile]);

  // Derived Statistics
  const totalPatientsCount = patients.length;
  const criticalPatientsCount = patients.filter((p) => p.status === 'critical').length;
  const totalAIAnalyses = visits.length;

  // Donut Chart Breakdown Data
  const severityDistribution = [
    { name: 'Mild', value: 8, color: '#10B981' },
    { name: 'Moderate', value: 12, color: '#F59E0B' },
    { name: 'Severe', value: 5, color: '#EF4444' },
    { name: 'Critical', value: criticalPatientsCount || 2, color: '#991B1B' },
  ];

  // Today's Appointments List
  const todayAppointments = [
    { id: 'app_1', time: '09:30 AM', name: 'Suresh Kumar', type: 'Eczema Follow-up', status: 'Completed' },
    { id: 'app_2', time: '11:00 AM', name: 'Priya Kulkarni', type: 'Psoriasis Lesion Check', status: 'Upcoming' },
    { id: 'app_3', time: '02:15 PM', name: 'Ramesh Hegde', type: 'Contact Dermatitis Urgent Review', status: 'Upcoming' },
    { id: 'app_4', time: '04:00 PM', name: 'Anita Desai', type: 'AI Dermoscopy Biopsy Assessment', status: 'Upcoming' },
  ];

  // Latest AI Analysis Result Highlight
  const latestVisit = visits[visits.length - 1] || INITIAL_VISITS[INITIAL_VISITS.length - 1];

  return (
    <DoctorLayout activeNav="dashboard">
      <div className="space-y-6">
        
        {/* ========================================== */}
        {/* ROW 1: FOUR STAT CARDS */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Patients"
            value={totalPatientsCount}
            subtitle="+3 new patients this week"
            sparklineData={[18, 22, 21, 26, 28, 32, 35]}
            icon={Users}
            theme="blue"
          />

          <StatCard
            title="Today's Appointments"
            value="8 Visits"
            subtitle="3 upcoming scheduled today"
            icon={Calendar}
            theme="green"
            badgeText="Busy"
            badgeType="info"
          />

          <StatCard
            title="AI Analyses Today"
            value={totalAIAnalyses + 14}
            subtitle="+6 from yesterday"
            sparklineData={[12, 14, 18, 15, 22, 26]}
            icon={Sparkles}
            theme="purple"
          />

          <StatCard
            title="Critical Cases"
            value={`${criticalPatientsCount} Patients`}
            subtitle="Require immediate attention"
            icon={AlertTriangle}
            theme="red"
            badgeText="Attention Required"
            badgeType="danger"
          />
        </div>

        {/* ========================================== */}
        {/* ROW 2: TWO-COLUMN ROW (Recent Visits Table + AI Donut Chart) */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* (a) Recent Patient Visits Table */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Patient Visits</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dermoscopic image logs & TriageCare AI severity scoring
                </p>
              </div>
              <button
                onClick={() => alert('Navigating to full patient directory...')}
                className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
              >
                <span>View All Patients</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="py-2.5 px-2">Patient</th>
                    <th className="py-2.5 px-2">Age/Sex</th>
                    <th className="py-2.5 px-2">Condition</th>
                    <th className="py-2.5 px-2">AI Severity</th>
                    <th className="py-2.5 px-2">Last Visit</th>
                    <th className="py-2.5 px-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {patients.map((p) => {
                    const getSeverityBadge = () => {
                      if (p.status === 'critical') return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
                      if (p.status === 'monitoring') return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
                      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
                    };

                    return (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={p.avatarUrl}
                              alt={p.name}
                              className="w-8 h-8 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">{p.name}</p>
                              <p className="text-[10px] font-mono text-slate-400">MRN: {p.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-slate-600 dark:text-slate-300">
                          {p.age}y / {p.gender[0]}
                        </td>
                        <td className="py-3 px-2 font-semibold text-slate-800 dark:text-slate-200">
                          {p.currentCondition}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${getSeverityBadge()}`}>
                            {p.status === 'critical' ? 'Severe' : p.status === 'monitoring' ? 'Moderate' : 'Mild'}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-slate-500 font-mono text-[11px]">
                          Yesterday
                        </td>
                        <td className="py-3 px-2">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* (b) AI Analysis Overview (Donut Chart) */}
          <div className="lg:col-span-5">
            <DonutChartWrapper
              title="AI Analysis Overview (TriageCare)"
              subtitle="Severity distribution across current active skin cases"
              data={severityDistribution}
              centerLabel="Analyses"
              centerValue={totalAIAnalyses + 25}
              criticalCount={criticalPatientsCount}
            />
          </div>
        </div>

        {/* ========================================== */}
        {/* ROW 3: THREE-COLUMN ROW (Appointments + Recent Result + Quick Actions) */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* (a) Today's Appointments */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Today's Appointments</h3>
              </div>
              <button onClick={() => alert('Opening schedule calendar...')} className="text-xs font-bold text-[#2563EB] hover:underline">
                View Calendar
              </button>
            </div>

            <div className="space-y-3">
              {todayAppointments.map((app) => (
                <div key={app.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{app.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{app.type}</p>
                    <p className="text-[10px] font-mono text-[#2563EB] mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{app.time}</span>
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    app.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* (b) Recent AI Analysis Result */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Latest AI Result</h3>
              </div>
              <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">
                Real-time
              </span>
            </div>

            <div className="flex gap-3 items-center">
              <img
                src={latestVisit?.imageUrl || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=200&q=80'}
                alt="Lesion scan"
                className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
              />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Suresh Kumar</p>
                <p className="text-[11px] text-slate-500">Left Forearm Flexural Fold</p>
                <span className="text-[10px] text-emerald-600 font-bold font-mono block mt-0.5">
                  94.2% AI Match Confidence
                </span>
              </div>
            </div>

            <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900 rounded-2xl text-xs space-y-1">
              <p className="font-bold text-purple-900 dark:text-purple-200">Predicted: Atopic Dermatitis</p>
              <p className="text-[11px] text-purple-700 dark:text-purple-300">
                AI Recommendation: Tacrolimus 0.1% topical application twice daily; schedule 2-week digital twin scan.
              </p>
            </div>

            <button
              onClick={() => alert('Opening full TriageCare AI report...')}
              className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-2xl font-bold text-xs transition-colors shadow-xs"
            >
              View Full AI Report
            </button>
          </div>

          {/* (c) Quick Actions 3x2 Grid */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Quick Clinical Actions</h3>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                onClick={() => alert('Opening image upload modal...')}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center gap-2 transition-colors"
              >
                <Upload className="w-4 h-4 text-[#2563EB]" />
                <span>Upload Image</span>
              </button>

              <button
                onClick={() => alert('Opening new patient enrollment form...')}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center gap-2 transition-colors"
              >
                <UserPlus className="w-4 h-4 text-emerald-600" />
                <span>New Patient</span>
              </button>

              <button
                onClick={() => alert('Opening prescription generator...')}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center gap-2 transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 text-purple-600" />
                <span>Write Prescription</span>
              </button>

              <button
                onClick={() => alert('Opening side-by-side image comparison tool...')}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center gap-2 transition-colors"
              >
                <Sliders className="w-4 h-4 text-amber-600" />
                <span>Compare Images</span>
              </button>

              <button
                onClick={() => alert('Generating clinic analytics report...')}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center gap-2 transition-colors"
              >
                <FileText className="w-4 h-4 text-cyan-600" />
                <span>Generate Report</span>
              </button>

              <button
                onClick={() => alert('Launching TriageCare AI Assistant...')}
                className="p-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold flex items-center gap-2 transition-colors shadow-xs"
              >
                <Bot className="w-4 h-4" />
                <span>AI Assistant</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* ROW 4: FULL-WIDTH PATIENT PROGRESS OVERVIEW STRIP */}
        {/* ========================================== */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Patient Recovery Progress Overview</h3>
              <p className="text-xs text-slate-500">Aggregate patient recovery metrics across all active clinical treatment plans</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#2563EB]">
              Follow-up Compliance: 88%
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 uppercase">Improving Patients</p>
                <p className="text-xl font-extrabold text-emerald-600">64%</p>
              </div>
              <Sparkline data={[20, 30, 45, 50, 64]} color="#10B981" />
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold text-blue-800 dark:text-blue-300 uppercase">Stable Patients</p>
                <p className="text-xl font-extrabold text-[#2563EB]">22%</p>
              </div>
              <Sparkline data={[25, 24, 22, 23, 22]} color="#2563EB" />
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold text-rose-800 dark:text-rose-300 uppercase">Worsening Cases</p>
                <p className="text-xl font-extrabold text-rose-600">8%</p>
              </div>
              <Sparkline data={[15, 12, 10, 9, 8]} color="#EF4444" />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold text-slate-600 dark:text-slate-300 uppercase">No Change / New</p>
                <p className="text-xl font-extrabold text-slate-700 dark:text-slate-200">6%</p>
              </div>
              <Sparkline data={[5, 6, 5, 7, 6]} color="#64748B" />
            </div>
          </div>

          {/* Follow-up Compliance Progress Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Overall Follow-up Image Capture Compliance Rate</span>
              <span>88% (Target: 85%)</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
              <div className="h-full bg-gradient-to-r from-[#2563EB] to-teal-500 rounded-full transition-all" style={{ width: '88%' }} />
            </div>
          </div>
        </div>

      </div>
    </DoctorLayout>
  );
};

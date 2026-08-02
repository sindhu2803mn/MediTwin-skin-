import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { PatientLayout } from '../components/layout/PatientLayout';
import { StatCard } from '../components/common/dashboard/StatCard';
import { Visit, Patient } from '../types';
import { INITIAL_VISITS, INITIAL_PATIENTS } from '../services/seedData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  Calendar,
  Activity,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Pill,
  UploadCloud,
  CheckCircle2,
  Clock,
  Lightbulb,
  ShieldCheck,
  Bot,
} from 'lucide-react';

export const PatientDashboard: React.FC = () => {
  const { userDoc, patientProfile } = useAuth();
  const [patientData, setPatientData] = useState<Patient | null>(patientProfile);
  const [visits, setVisits] = useState<Visit[]>(INITIAL_VISITS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPatientDetails() {
      const targetId = userDoc?.uid || patientProfile?.id || 'pat_1';
      try {
        // Fetch patient doc from Firestore
        const pSnap = await getDoc(doc(db, 'patients', targetId));
        if (pSnap.exists()) {
          setPatientData(pSnap.data() as Patient);
        } else if (!patientData) {
          setPatientData(INITIAL_PATIENTS[0]);
        }

        // Fetch visits for this patient from Firestore
        const vQuery = query(collection(db, 'visits'), where('patientId', '==', targetId));
        const vSnap = await getDocs(vQuery);
        if (!vSnap.empty) {
          const loadedVisits: Visit[] = [];
          vSnap.forEach((d) => loadedVisits.push(d.data() as Visit));
          loadedVisits.sort((a, b) => new Date(a.visitDate).getTime() - new Date(b.visitDate).getTime());
          setVisits(loadedVisits);
        }
      } catch (err) {
        console.warn('Using fallback seed data for patient dashboard:', err);
      } finally {
        setLoading(false);
      }
    }

    loadPatientDetails();
  }, [userDoc, patientProfile]);

  const activePatient = patientData || INITIAL_PATIENTS[0];
  const firstVisit = visits[0] || INITIAL_VISITS[0];
  const latestVisit = visits[visits.length - 1] || INITIAL_VISITS[INITIAL_VISITS.length - 1];

  // Recharts Timeline Chart Data
  const chartData = visits.map((v) => ({
    date: new Date(v.visitDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    healing: v.healingPercentage,
    day: `Day ${v.dayNumber}`,
  }));

  // Today's Medications List
  const todayMeds = [
    { name: 'Tacrolimus Ointment 0.1%', instructions: 'Apply thin layer to affected arm fold', time: '08:00 AM & 08:00 PM', status: 'Taken' },
    { name: 'Cetirizine 10mg Tablet', instructions: '1 tablet once daily before sleep', time: '09:30 PM', status: 'Pending' },
    { name: 'Emollient Moisturizer Base', instructions: 'Apply liberally 3-4 times daily post-bath', time: 'As needed', status: 'Ongoing' },
  ];

  return (
    <PatientLayout activeNav="dashboard">
      <div className="space-y-6">
        
        {/* ========================================== */}
        {/* ROW 1: FOUR STAT CARDS */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Overall Healing Progress"
            value={`${activePatient.healingPercentage}%`}
            subtitle="↑ 12% improvement this month"
            icon={TrendingUp}
            sparklineData={visits.map((v) => v.healingPercentage)}
            theme="green"
            badgeText="Healing"
            badgeType="success"
          />

          <StatCard
            title="Next Appointment"
            value="18 May, 10:30 AM"
            subtitle={`Dr. ${activePatient.assignedDoctorName || 'Rajesh Sharma'}`}
            linkText="View Details"
            onLinkClick={() => alert('Appointment details: Dermatological Follow-up on 18 May at 10:30 AM')}
            icon={Calendar}
            theme="blue"
          />

          <StatCard
            title="Active Treatment"
            value={activePatient.currentCondition || 'Atopic Dermatitis'}
            subtitle="Skin Digital Twin Active Protocol"
            linkText="View Report"
            onLinkClick={() => alert('View clinical report protocol')}
            icon={Activity}
            theme="purple"
            badgeText="Moderate"
            badgeType="warning"
          />

          <StatCard
            title="Unread Messages"
            value="2 New"
            subtitle="From Dr. Sharma & Clinic Admin"
            linkText="View Messages"
            onLinkClick={() => alert('Opening clinical messaging inbox')}
            icon={MessageSquare}
            theme="amber"
          />
        </div>

        {/* ========================================== */}
        {/* ROW 2: TWO-COLUMN ROW (Healing Timeline + Image Comparison) */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* (a) Healing Timeline Chart */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#06B6D4]" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">Healing Trajectory Timeline</h2>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Longitudinal skin recovery progress (% calculated by TriageCare AI & Doctor evaluations)
                </p>
              </div>
              <button
                onClick={() => alert('Navigating to full digital twin timeline...')}
                className="text-xs font-bold text-[#06B6D4] hover:underline"
              >
                View Full Timeline →
              </button>
            </div>

            <div className="h-60 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="patientColorHealing" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis domain={[0, 100]} stroke="#94A3B8" fontSize={11} tickLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderRadius: '12px',
                      color: '#FFF',
                      fontSize: '12px',
                      border: 'none',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="healing"
                    stroke="#06B6D4"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#patientColorHealing)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* (b) Last Uploaded Image Comparison */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Lesion Progress Comparison</h2>
              <button
                onClick={() => alert('Opening gallery of all dermoscopic captures...')}
                className="text-xs font-bold text-[#06B6D4] hover:underline"
              >
                View All Images
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 relative my-auto">
              {/* Before Image */}
              <div className="space-y-1 text-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <img
                    src={firstVisit.imageUrl}
                    alt="Initial Capture"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-md backdrop-blur">
                    Initial Scan
                  </span>
                </div>
                <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 mt-1">
                  Day {firstVisit.dayNumber} ({firstVisit.visitDate})
                </p>
              </div>

              {/* After Image */}
              <div className="space-y-1 text-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-cyan-500">
                  <img
                    src={latestVisit.imageUrl}
                    alt="Latest Capture"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-[#06B6D4] text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
                    Latest Scan
                  </span>
                </div>
                <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 mt-1">
                  Day {latestVisit.dayNumber} ({latestVisit.visitDate})
                </p>
              </div>
            </div>

            {/* Improvement Status Pill */}
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-2xl text-center">
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Improvement Detected · Healing Progress: {latestVisit.healingPercentage}%</span>
              </p>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* ROW 3: THREE-COLUMN ROW (AI Summary + Meds + Quick Actions) */}
        {/* ========================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* (a) AI Clinical Summary Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-[#06B6D4]" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">AI Clinical Summary</h3>
              </div>
              <span className="text-[10px] bg-cyan-100 text-cyan-800 font-extrabold px-2 py-0.5 rounded-full uppercase">
                From TriageCare AI
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
                <span className="text-slate-500 font-medium">Condition</span>
                <span className="font-bold text-slate-900 dark:text-white">Atopic Dermatitis</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
                <span className="text-slate-500 font-medium">AI Severity Grade</span>
                <span className="font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">Moderate</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
                <span className="text-slate-500 font-medium">AI Confidence Score</span>
                <span className="font-mono font-bold text-emerald-600">94.2% Match</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Doctor Status</span>
                <span className="font-bold text-[#2563EB]">Reviewed & Confirmed</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#06B6D4] mb-1" />
              <span>This is an AI-assisted analysis. Please follow your doctor's official advice for medication adjustments.</span>
            </div>
          </div>

          {/* (b) Today's Medications */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Today's Medications</h3>
              </div>
              <button onClick={() => alert('View all prescriptions')} className="text-xs font-bold text-[#06B6D4] hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {todayMeds.map((med, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-start gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-950 text-purple-600 rounded-xl shrink-0 mt-0.5">
                    <Pill className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{med.name}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        med.status === 'Taken' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {med.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{med.instructions}</p>
                    <p className="text-[10px] font-mono text-purple-600 dark:text-purple-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{med.time}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* (c) Quick Actions 2x2 Grid */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Quick Actions</h3>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => alert('Opening follow-up image uploader...')}
                className="p-4 rounded-2xl bg-gradient-to-br from-[#06B6D4] to-teal-600 text-white font-bold text-xs flex flex-col items-center text-center gap-2 shadow-md hover:opacity-95 transition-all"
              >
                <UploadCloud className="w-6 h-6" />
                <span>Upload New Image</span>
              </button>

              <button
                onClick={() => alert('Opening appointment scheduler...')}
                className="p-4 rounded-2xl bg-gradient-to-br from-[#2563EB] to-blue-700 text-white font-bold text-xs flex flex-col items-center text-center gap-2 shadow-md hover:opacity-95 transition-all"
              >
                <Calendar className="w-6 h-6" />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={() => alert('Opening symptom tracker log...')}
                className="p-4 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white font-bold text-xs flex flex-col items-center text-center gap-2 shadow-md hover:opacity-95 transition-all"
              >
                <Activity className="w-6 h-6" />
                <span>Symptom Tracker</span>
              </button>

              <button
                onClick={() => alert('Opening AI Skin Assistant chat...')}
                className="p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-xs flex flex-col items-center text-center gap-2 shadow-md hover:opacity-95 transition-all"
              >
                <Sparkles className="w-6 h-6" />
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* ROW 4: FULL-WIDTH HEALTH TIPS BANNER */}
        {/* ========================================== */}
        <div className="bg-gradient-to-r from-teal-50 via-cyan-50 to-blue-50 dark:from-slate-900 dark:via-cyan-950/30 dark:to-slate-900 border border-cyan-200 dark:border-cyan-900/60 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#06B6D4] text-white rounded-2xl shadow-md shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#06B6D4]">
                Dermatology Health Tip of the Day
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                Maintain Moisture Barrier & Avoid Hot Showers
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Hot water strips natural skin lipids, exacerbating eczema flare-ups. Apply your ointment within 3 minutes of pat-drying for maximum skin barrier moisture retention.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1594824813566-88855ce78907?auto=format&fit=crop&w=150&q=80"
              alt="Dermatologist tip"
              className="w-12 h-12 rounded-2xl object-cover border-2 border-white dark:border-slate-800 shadow-sm"
            />
            <div className="text-left text-xs">
              <p className="font-bold text-slate-900 dark:text-white">Dr. Ananya Gowda</p>
              <p className="text-[10px] text-slate-500">Pediatric Dermatology Lead</p>
            </div>
          </div>
        </div>

      </div>
    </PatientLayout>
  );
};

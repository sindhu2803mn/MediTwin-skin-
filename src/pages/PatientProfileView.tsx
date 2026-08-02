import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Activity,
  Calendar,
  FileText,
  Stethoscope,
  TrendingUp,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { doc, getDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Patient, Visit } from '../types';
import { INITIAL_PATIENTS, INITIAL_VISITS } from '../services/seedData';
import { DigitalTwinTimeline } from '../components/digitaltwin/DigitalTwinTimeline';
import { BeforeAfterSlider } from '../components/common/BeforeAfterSlider';
import { formatDate } from '../lib/utils';

export const PatientProfileView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [patient, setPatient] = useState<Patient | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPatientData() {
      const patientId = id || 'pat_1';

      // Fallback local match
      const localPat = INITIAL_PATIENTS.find((p) => p.id === patientId) || INITIAL_PATIENTS[0];
      const localVisits = INITIAL_VISITS.filter((v) => v.patientId === patientId);

      try {
        const patSnap = await getDoc(doc(db, 'patients', patientId));
        if (patSnap.exists()) {
          setPatient({ id: patSnap.id, ...patSnap.data() } as Patient);
        } else {
          setPatient(localPat);
        }

        const visitSnap = await getDocs(
          query(collection(db, 'visits'), where('patientId', '==', patientId))
        );
        if (!visitSnap.empty) {
          const loaded: Visit[] = [];
          visitSnap.forEach((d) => loaded.push({ id: d.id, ...d.data() } as Visit));
          setVisits(loaded);
        } else {
          setVisits(localVisits.length > 0 ? localVisits : INITIAL_VISITS);
        }
      } catch (err) {
        console.warn('Firestore profile fetch fallback:', err);
        setPatient(localPat);
        setVisits(localVisits.length > 0 ? localVisits : INITIAL_VISITS);
      } finally {
        setLoading(false);
      }
    }

    fetchPatientData();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-4 text-center text-slate-500 animate-pulse">
        Loading patient digital twin records...
      </div>
    );
  }

  if (!patient) return null;

  const firstVisit = visits[0];
  const latestVisit = visits[visits.length - 1];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Back to Dashboard */}
      <button
        onClick={() => navigate('/doctor')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Clinician Register</span>
      </button>

      {/* Patient Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <img
              src={patient.avatarUrl}
              alt={patient.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500/30"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {patient.name}
                </h1>
                <span
                  className={`text-xs font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    patient.status === 'critical'
                      ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  {patient.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Age: {patient.age} • Gender: {patient.gender} • ID: {patient.id}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="text-center px-3 border-r border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Healing Progress</span>
              <span className="text-xl font-black text-teal-600 dark:text-teal-400">{patient.healingPercentage}%</span>
            </div>
            <div className="text-center px-3">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Encounters</span>
              <span className="text-xl font-black text-blue-600 dark:text-cyan-400">{visits.length} Visits</span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          
          <div className="space-y-1">
            <span className="text-slate-400 font-bold uppercase tracking-wider block">Primary Diagnosis</span>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{patient.currentCondition}</p>
            <p className="text-slate-500">Affected Area: {patient.affectedArea}</p>
          </div>

          <div className="space-y-1">
            <span className="text-slate-400 font-bold uppercase tracking-wider block">Medical History & Allergies</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {patient.medicalHistory.map((item, i) => (
                <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-slate-400 font-bold uppercase tracking-wider block">Attending Physician</span>
            <p className="text-sm font-bold text-blue-700 dark:text-cyan-300 flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4" /> {patient.assignedDoctorName || 'Dr. Rajesh Sharma'}
            </p>
            <p className="text-slate-500">Contact: {patient.phone || '+91 98450 12345'}</p>
          </div>
        </div>
      </div>

      {/* Before vs After Visual Comparison Slider */}
      {firstVisit && latestVisit && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
            Longitudinal Lesion Transformation (Day 1 vs Latest Capture)
          </h2>
          <BeforeAfterSlider
            beforeImage={firstVisit.imageUrl}
            afterImage={latestVisit.imageUrl}
            beforeLabel={`Day ${firstVisit.dayNumber} (${formatDate(firstVisit.visitDate)})`}
            afterLabel={`Day ${latestVisit.dayNumber} (${formatDate(latestVisit.visitDate)})`}
          />
        </div>
      )}

      {/* Digital Twin Interactive Timeline */}
      <DigitalTwinTimeline
        visits={visits}
        patientName={patient.name}
        affectedArea={patient.affectedArea}
      />
    </div>
  );
};

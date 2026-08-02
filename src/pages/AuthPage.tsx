import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import {
  Stethoscope,
  User,
  ShieldCheck,
  Lock,
  Mail,
  Building2,
  Key,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Activity,
  X,
  Sparkles,
} from 'lucide-react';

// ==========================================
// ZOD VALIDATION SCHEMAS
// ==========================================

const doctorLoginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

const doctorRegisterSchema = z
  .object({
    name: z.string().min(2, { message: 'Full name must be at least 2 characters' }),
    email: z.string().email({ message: 'Invalid email address' }),
    hospitalId: z.string().min(1, { message: 'Hospital or Clinic ID is required' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const patientLoginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

const patientRegisterSchema = z
  .object({
    name: z.string().min(2, { message: 'Full name must be at least 2 characters' }),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string(),
    otp: z.string().optional(), // OTP input present in UI, commented as placeholder in v1
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const adminLoginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
});

type DoctorLoginForm = z.infer<typeof doctorLoginSchema>;
type DoctorRegisterForm = z.infer<typeof doctorRegisterSchema>;
type PatientLoginForm = z.infer<typeof patientLoginSchema>;
type PatientRegisterForm = z.infer<typeof patientRegisterSchema>;
type AdminLoginForm = z.infer<typeof adminLoginSchema>;
type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export const AuthPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signIn, signUp, resetPassword, setDemoUser } = useAuth();

  const initialRoleParam = (searchParams.get('role') as UserRole) || 'doctor';
  const [activeRole, setActiveRole] = useState<UserRole>(
    ['doctor', 'patient', 'admin'].includes(initialRoleParam) ? initialRoleParam : 'doctor'
  );
  const [isRegisterMode, setIsRegisterMode] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showForgotModal, setShowForgotModal] = useState<boolean>(false);

  // Forms
  const docLoginForm = useForm<DoctorLoginForm>({
    resolver: zodResolver(doctorLoginSchema),
    defaultValues: { email: 'dr.sharma@meditwin.org', password: 'password123' },
  });

  const docRegisterForm = useForm<DoctorRegisterForm>({
    resolver: zodResolver(doctorRegisterSchema),
    defaultValues: { name: '', email: '', hospitalId: '', password: '', confirmPassword: '' },
  });

  const patLoginForm = useForm<PatientLoginForm>({
    resolver: zodResolver(patientLoginSchema),
    defaultValues: { email: 'patient.suresh@gmail.com', password: 'password123' },
  });

  const patRegisterForm = useForm<PatientRegisterForm>({
    resolver: zodResolver(patientRegisterSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', otp: '123456' },
  });

  const adminLoginForm = useForm<AdminLoginForm>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: 'admin@meditwin.org', password: 'password123' },
  });

  const forgotForm = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  // Reset errors when switching tab or mode
  const handleRoleSwitch = (role: UserRole) => {
    setActiveRole(role);
    setIsRegisterMode(false);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  // Submit Handlers
  const handleDoctorLogin = async (data: DoctorLoginForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await signIn(data.email, data.password, 'doctor');
      navigate('/doctor');
    } catch (err: any) {
      setErrorMessage(err.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleDoctorRegister = async (data: DoctorRegisterForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await signUp(data.email, data.password, 'doctor', {
        displayName: data.name,
        hospitalId: data.hospitalId,
      });
      navigate('/doctor');
    } catch (err: any) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
    }
  };

  const handlePatientLogin = async (data: PatientLoginForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await signIn(data.email, data.password, 'patient');
      navigate('/patient');
    } catch (err: any) {
      setErrorMessage(err.message || 'Login failed. Please check your credentials.');
    }
  };

  const handlePatientRegister = async (data: PatientRegisterForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      // Note: OTP input field value is logged for UI inspection but skipped for SMS provider in v1
      console.log('v1 OTP input provided:', data.otp, '- proceeding directly with email/password auth.');

      await signUp(data.email, data.password, 'patient', {
        displayName: data.name,
      });
      navigate('/patient');
    } catch (err: any) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
    }
  };

  const handleAdminLogin = async (data: AdminLoginForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await signIn(data.email, data.password, 'admin');
      navigate('/admin');
    } catch (err: any) {
      setErrorMessage(err.message || 'Admin authentication failed.');
    }
  };

  const handleForgotPassword = async (data: ForgotPasswordForm) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await resetPassword(data.email);
      setSuccessMessage(t('auth.resetSent') || 'Password reset link sent to your email.');
      setShowForgotModal(false);
      forgotForm.reset();
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to send password reset email.');
    }
  };

  // Demo Switcher Quick Action
  const handleDemoBypass = (role: UserRole) => {
    setDemoUser(role);
    if (role === 'doctor') navigate('/doctor');
    else if (role === 'patient') navigate('/patient');
    else navigate('/admin');
  };

  // Accent theme colors based on active role
  const getAccentBg = () => {
    if (activeRole === 'doctor') return 'from-[#2563EB] to-blue-700';
    if (activeRole === 'patient') return 'from-[#06B6D4] to-teal-600';
    return 'from-indigo-600 to-slate-900';
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        
        {/* ========================================== */}
        {/* LEFT PANEL: BRAND / ILLUSTRATION SIDEBAR */}
        {/* ========================================== */}
        <div className={`lg:col-span-5 bg-gradient-to-br ${getAccentBg()} p-8 text-white flex flex-col justify-between relative overflow-hidden transition-all duration-500`}>
          <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
            <Activity className="w-96 h-96" />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">
                M
              </div>
              <span className="text-2xl font-bold tracking-tight">MediTwin Skin</span>
            </div>

            <div className="space-y-2 pt-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-100 dark:text-cyan-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
                {activeRole === 'doctor' ? 'Clinical Doctor Portal' : activeRole === 'patient' ? 'Patient Digital Twin Care' : 'System Administration'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {activeRole === 'doctor' && 'Longitudinal Lesion Monitoring'}
                {activeRole === 'patient' && 'Your Skin Digital Twin Journey'}
                {activeRole === 'admin' && 'Central Access & Role Controls'}
              </h2>
              <p className="text-xs text-white/80 leading-relaxed pt-2">
                {activeRole === 'doctor' && 'Review AI-assisted lesion progress, multi-modal triage ratings, and digital twin time-series tracking.'}
                {activeRole === 'patient' && 'Track healing progress, compare before & after dermoscopic scans, and stay connected with your dermatologist.'}
                {activeRole === 'admin' && 'Manage authenticated users, verify single source of truth Firestore roles, and audit system metrics.'}
              </p>
            </div>
          </div>

          {/* Quick Demo Shortcuts */}
          <div className="relative z-10 pt-8 border-t border-white/20 space-y-3">
            <div className="flex items-center justify-between text-xs text-white/80">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Quick Demo Access (v1 Bypass)</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoBypass('doctor')}
                className="px-2 py-1.5 bg-white/15 hover:bg-white/25 rounded-lg text-[11px] font-bold text-white backdrop-blur transition-all text-center border border-white/20"
              >
                Dr. Sharma
              </button>
              <button
                type="button"
                onClick={() => handleDemoBypass('patient')}
                className="px-2 py-1.5 bg-white/15 hover:bg-white/25 rounded-lg text-[11px] font-bold text-white backdrop-blur transition-all text-center border border-white/20"
              >
                Patient Suresh
              </button>
              <button
                type="button"
                onClick={() => handleDemoBypass('admin')}
                className="px-2 py-1.5 bg-white/15 hover:bg-white/25 rounded-lg text-[11px] font-bold text-white backdrop-blur transition-all text-center border border-white/20"
              >
                Admin
              </button>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* RIGHT PANEL: AUTH FORM & TABS */}
        {/* ========================================== */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          
          {/* Role Navigation Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => handleRoleSwitch('doctor')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                activeRole === 'doctor'
                  ? 'bg-white dark:bg-slate-900 text-[#2563EB] shadow-xs'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Portal</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleSwitch('patient')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                activeRole === 'patient'
                  ? 'bg-white dark:bg-slate-900 text-[#06B6D4] shadow-xs'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Patient Portal</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleSwitch('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                activeRole === 'admin'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Access</span>
            </button>
          </div>

          {/* Error Alert Banner */}
          {errorMessage && (
            <div className="p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-2xl flex items-start gap-3 text-xs text-red-800 dark:text-red-200 animate-fadeIn">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
              <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Success Alert Banner */}
          {successMessage && (
            <div className="p-4 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900 rounded-2xl flex items-start gap-3 text-xs text-teal-800 dark:text-teal-200 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{successMessage}</div>
              <button onClick={() => setSuccessMessage(null)} className="text-teal-500 hover:text-teal-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Form Header */}
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {activeRole === 'doctor' && (isRegisterMode ? t('auth.doctorRegisterTitle') : t('auth.doctorLoginTitle'))}
              {activeRole === 'patient' && (isRegisterMode ? t('auth.patientRegisterTitle') : t('auth.patientLoginTitle'))}
              {activeRole === 'admin' && t('auth.adminLoginTitle')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isRegisterMode ? 'Create your credentials to access the digital twin system.' : 'Sign in using your registered Firebase Auth email and password.'}
            </p>
          </div>

          {/* ========================================== */}
          {/* DOCTOR FORMS */}
          {/* ========================================== */}
          {activeRole === 'doctor' && (
            <div>
              {!isRegisterMode ? (
                /* Doctor Login Form */
                <form onSubmit={docLoginForm.handleSubmit(handleDoctorLogin)} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.email')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        {...docLoginForm.register('email')}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="dr.sharma@meditwin.org"
                      />
                    </div>
                    {docLoginForm.formState.errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{docLoginForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        {t('auth.password')}
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(true)}
                        className="text-[11px] font-bold text-[#2563EB] hover:underline"
                      >
                        {t('auth.forgotPassword')}
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="password"
                        {...docLoginForm.register('password')}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="••••••••"
                      />
                    </div>
                    {docLoginForm.formState.errors.password && (
                      <p className="text-[11px] text-red-600 mt-1">{docLoginForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={docLoginForm.formState.isSubmitting}
                    className="w-full bg-[#2563EB] text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{docLoginForm.formState.isSubmitting ? t('auth.submitting') : t('auth.loginBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Doctor Register Form */
                <form onSubmit={docRegisterForm.handleSubmit(handleDoctorRegister)} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.fullName')}
                    </label>
                    <div className="relative">
                      <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        {...docRegisterForm.register('name')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="Dr. Rajesh Sharma"
                      />
                    </div>
                    {docRegisterForm.formState.errors.name && (
                      <p className="text-[11px] text-red-600 mt-1">{docRegisterForm.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.hospitalId')} (Required)
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        {...docRegisterForm.register('hospitalId')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="HOSP-KAR-8821"
                      />
                    </div>
                    {docRegisterForm.formState.errors.hospitalId && (
                      <p className="text-[11px] text-red-600 mt-1">{docRegisterForm.formState.errors.hospitalId.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.email')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        {...docRegisterForm.register('email')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="dr.sharma@meditwin.org"
                      />
                    </div>
                    {docRegisterForm.formState.errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{docRegisterForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {t('auth.password')}
                      </label>
                      <input
                        type="password"
                        {...docRegisterForm.register('password')}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="••••••••"
                      />
                      {docRegisterForm.formState.errors.password && (
                        <p className="text-[11px] text-red-600 mt-1">{docRegisterForm.formState.errors.password.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {t('auth.confirmPassword')}
                      </label>
                      <input
                        type="password"
                        {...docRegisterForm.register('confirmPassword')}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                        placeholder="••••••••"
                      />
                      {docRegisterForm.formState.errors.confirmPassword && (
                        <p className="text-[11px] text-red-600 mt-1">{docRegisterForm.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={docRegisterForm.formState.isSubmitting}
                    className="w-full bg-[#2563EB] text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                  >
                    <span>{docRegisterForm.formState.isSubmitting ? t('auth.submitting') : t('auth.registerBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Mode Toggle Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 mt-4">
                {isRegisterMode ? 'Already registered as a doctor?' : 'New clinician joining MediTwin Skin?'}
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(!isRegisterMode)}
                  className="ml-2 font-bold text-[#2563EB] hover:underline"
                >
                  {isRegisterMode ? 'Sign In Here' : 'Create Doctor Account'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* PATIENT FORMS */}
          {/* ========================================== */}
          {activeRole === 'patient' && (
            <div>
              {!isRegisterMode ? (
                /* Patient Login Form */
                <form onSubmit={patLoginForm.handleSubmit(handlePatientLogin)} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.email')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        {...patLoginForm.register('email')}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="patient.suresh@gmail.com"
                      />
                    </div>
                    {patLoginForm.formState.errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{patLoginForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        {t('auth.password')}
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(true)}
                        className="text-[11px] font-bold text-[#06B6D4] hover:underline"
                      >
                        {t('auth.forgotPassword')}
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="password"
                        {...patLoginForm.register('password')}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="••••••••"
                      />
                    </div>
                    {patLoginForm.formState.errors.password && (
                      <p className="text-[11px] text-red-600 mt-1">{patLoginForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={patLoginForm.formState.isSubmitting}
                    className="w-full bg-[#06B6D4] text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-cyan-200 dark:shadow-none hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{patLoginForm.formState.isSubmitting ? t('auth.submitting') : t('auth.loginBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Patient Register Form */
                <form onSubmit={patRegisterForm.handleSubmit(handlePatientRegister)} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.fullName')}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        {...patRegisterForm.register('name')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="Suresh Kumar"
                      />
                    </div>
                    {patRegisterForm.formState.errors.name && (
                      <p className="text-[11px] text-red-600 mt-1">{patRegisterForm.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {t('auth.email')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        {...patRegisterForm.register('email')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="patient.suresh@gmail.com"
                      />
                    </div>
                    {patRegisterForm.formState.errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{patRegisterForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  {/* OTP Verification Field (Present in UI, explicitly NOT wired to SMS in v1) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Mobile OTP Verification
                      </label>
                      <span className="text-[10px] text-amber-600 bg-amber-50 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded font-mono border border-amber-200">
                        v1 Placeholder (Verification Bypassed)
                      </span>
                    </div>
                    <div className="relative">
                      <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        {...patRegisterForm.register('otp')}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4] font-mono tracking-widest"
                        placeholder="123456"
                      />
                    </div>
                    {/* Developer comment: OTP verification skipped in v1 - email/password registration proceeds directly */}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {t('auth.password')}
                      </label>
                      <input
                        type="password"
                        {...patRegisterForm.register('password')}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="••••••••"
                      />
                      {patRegisterForm.formState.errors.password && (
                        <p className="text-[11px] text-red-600 mt-1">{patRegisterForm.formState.errors.password.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {t('auth.confirmPassword')}
                      </label>
                      <input
                        type="password"
                        {...patRegisterForm.register('confirmPassword')}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#06B6D4]"
                        placeholder="••••••••"
                      />
                      {patRegisterForm.formState.errors.confirmPassword && (
                        <p className="text-[11px] text-red-600 mt-1">{patRegisterForm.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={patRegisterForm.formState.isSubmitting}
                    className="w-full bg-[#06B6D4] text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-cyan-200 dark:shadow-none hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                  >
                    <span>{patRegisterForm.formState.isSubmitting ? t('auth.submitting') : t('auth.registerBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Mode Toggle Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 mt-4">
                {isRegisterMode ? 'Already registered as a patient?' : 'New patient starting skin digital twin monitoring?'}
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(!isRegisterMode)}
                  className="ml-2 font-bold text-[#06B6D4] hover:underline"
                >
                  {isRegisterMode ? 'Sign In Here' : 'Create Patient Account'}
                </button>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* ADMIN FORM */}
          {/* ========================================== */}
          {activeRole === 'admin' && (
            <div className="space-y-4">
              <div className="p-3 bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 rounded-xl text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <p>
                  Admin accounts are seeded directly in Firestore. Public self-registration is disabled for security compliance.
                </p>
              </div>

              <form onSubmit={adminLoginForm.handleSubmit(handleAdminLogin)} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('auth.email')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      {...adminLoginForm.register('email')}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                      placeholder="admin@meditwin.org"
                    />
                  </div>
                  {adminLoginForm.formState.errors.email && (
                    <p className="text-[11px] text-red-600 mt-1">{adminLoginForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t('auth.password')}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-[11px] font-bold text-indigo-600 hover:underline"
                    >
                      {t('auth.forgotPassword')}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      {...adminLoginForm.register('password')}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                      placeholder="••••••••"
                    />
                  </div>
                  {adminLoginForm.formState.errors.password && (
                    <p className="text-[11px] text-red-600 mt-1">{adminLoginForm.formState.errors.password.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={adminLoginForm.formState.isSubmitting}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{adminLoginForm.formState.isSubmitting ? t('auth.submitting') : 'Sign In as Admin'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

      {/* ========================================== */}
      {/* FORGOT PASSWORD MODAL */}
      {/* ========================================== */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Reset Password</h4>
              <button
                onClick={() => setShowForgotModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Enter your registered Firebase Auth email address below. We will send a real password reset link via Firebase's authentication service.
            </p>

            <form onSubmit={forgotForm.handleSubmit(handleForgotPassword)} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.email')}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    {...forgotForm.register('email')}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                    placeholder="user@meditwin.org"
                  />
                </div>
                {forgotForm.formState.errors.email && (
                  <p className="text-[11px] text-red-600 mt-1">{forgotForm.formState.errors.email.message}</p>
                )}
              </div>

              <div className="flex items-center gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotForm.formState.isSubmitting}
                  className="px-4 py-2 text-xs font-bold bg-[#2563EB] text-white rounded-xl shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

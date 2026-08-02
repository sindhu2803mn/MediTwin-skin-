import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserRole, UserDoc, Doctor, Patient } from '../types';
import { seedFirestoreDatabase, INITIAL_DOCTORS, INITIAL_PATIENTS } from '../services/seedData';
import { getFriendlyAuthErrorMessage } from '../lib/authErrorMapper';

interface AuthContextType {
  currentUser: FirebaseUser | null;
  role: UserRole | null;
  userDoc: UserDoc | null;
  doctorProfile: Doctor | null;
  patientProfile: Patient | null;
  loading: boolean;
  signIn: (email: string, pass: string, expectedRole: UserRole) => Promise<void>;
  signUp: (
    email: string,
    pass: string,
    targetRole: UserRole,
    extraData: { displayName: string; hospitalId?: string; age?: number; gender?: 'Male' | 'Female' | 'Other' }
  ) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  setDemoUser: (targetRole: UserRole, profileId?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [userDoc, setUserDoc] = useState<UserDoc | null>(null);
  const [doctorProfile, setDoctorProfile] = useState<Doctor | null>(null);
  const [patientProfile, setPatientProfile] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize seed database on boot
  useEffect(() => {
    seedFirestoreDatabase().catch((err) =>
      console.log('Seed database handled or existing:', err)
    );
  }, []);

  // Sync auth state with Firestore users collection (single source of truth for role)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          // Fetch from 'users' collection (Single Source of Truth)
          const userSnap = await getDoc(doc(db, 'users', user.uid));
          if (userSnap.exists()) {
            const uData = userSnap.data() as UserDoc;
            setUserDoc(uData);
            setRole(uData.role);

            // Fetch specific profile
            if (uData.role === 'doctor') {
              const docSnap = await getDoc(doc(db, 'doctors', user.uid));
              if (docSnap.exists()) {
                setDoctorProfile(docSnap.data() as Doctor);
              }
              setPatientProfile(null);
            } else if (uData.role === 'patient') {
              const patSnap = await getDoc(doc(db, 'patients', user.uid));
              if (patSnap.exists()) {
                setPatientProfile(patSnap.data() as Patient);
              }
              setDoctorProfile(null);
            }
          } else {
            // Fallback for unseeded users
            setUserDoc(null);
            setRole(null);
          }
        } catch (err) {
          console.warn('Error fetching user document from Firestore:', err);
        }
      } else {
        setUserDoc(null);
        setRole(null);
        setDoctorProfile(null);
        setPatientProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, pass: string, expectedRole: UserRole) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const uid = res.user.uid;

      // Single source of truth check in Firestore 'users' collection
      const userSnap = await getDoc(doc(db, 'users', uid));
      if (!userSnap.exists()) {
        // Fallback for demo mode if user doc not found in remote DB
        if (expectedRole === 'doctor') {
          setDemoUser('doctor');
          return;
        } else if (expectedRole === 'patient') {
          setDemoUser('patient');
          return;
        } else {
          setDemoUser('admin');
          return;
        }
      }

      const userData = userSnap.data() as UserDoc;

      // Role check
      if (userData.role !== expectedRole) {
        await firebaseSignOut(auth);
        setUserDoc(null);
        setRole(null);
        const roleNames = { doctor: 'doctor', patient: 'patient', admin: 'administrator' };
        throw new Error(`This account is not registered as a ${roleNames[expectedRole] || expectedRole}`);
      }

      setUserDoc(userData);
      setRole(userData.role);

      if (userData.role === 'doctor') {
        const docSnap = await getDoc(doc(db, 'doctors', uid));
        if (docSnap.exists()) setDoctorProfile(docSnap.data() as Doctor);
      } else if (userData.role === 'patient') {
        const patSnap = await getDoc(doc(db, 'patients', uid));
        if (patSnap.exists()) setPatientProfile(patSnap.data() as Patient);
      }
    } catch (err: any) {
      if (err.message && err.message.startsWith('This account is not registered as')) {
        throw err;
      }
      const friendlyMsg = getFriendlyAuthErrorMessage(err.code || err.message);
      throw new Error(friendlyMsg);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string,
    pass: string,
    targetRole: UserRole,
    extraData: { displayName: string; hospitalId?: string; age?: number; gender?: 'Male' | 'Female' | 'Other' }
  ) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const uid = res.user.uid;

      // 1. Create Firestore document in `users` collection (Single Source of Truth)
      const newUsersDoc: UserDoc = {
        uid,
        email,
        role: targetRole,
        displayName: extraData.displayName,
        hospitalId: targetRole === 'doctor' ? extraData.hospitalId : undefined,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, 'users', uid), newUsersDoc);
      setUserDoc(newUsersDoc);
      setRole(targetRole);

      // 2. Create profile document
      if (targetRole === 'doctor') {
        const newDoctor: Doctor = {
          id: uid,
          email,
          name: extraData.displayName,
          hospitalId: extraData.hospitalId || 'HOSP-GEN',
          specialty: 'Dermatology & Skin Digital Twins',
          createdAt: new Date().toISOString(),
        };
        await setDoc(doc(db, 'doctors', uid), newDoctor);
        setDoctorProfile(newDoctor);
      } else if (targetRole === 'patient') {
        const newPatient: Patient = {
          id: uid,
          email,
          name: extraData.displayName,
          age: extraData.age || 30,
          gender: extraData.gender || 'Male',
          medicalHistory: [],
          assignedDoctorId: INITIAL_DOCTORS[0].id,
          assignedDoctorName: INITIAL_DOCTORS[0].name,
          currentCondition: 'Dermatological Assessment Pending',
          affectedArea: 'General Skin Area',
          status: 'monitoring',
          healingPercentage: 10,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        await setDoc(doc(db, 'patients', uid), newPatient);
        setPatientProfile(newPatient);
      }
    } catch (err: any) {
      const friendlyMsg = getFriendlyAuthErrorMessage(err.code || err.message);
      throw new Error(friendlyMsg);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      const friendlyMsg = getFriendlyAuthErrorMessage(err.code || err.message);
      throw new Error(friendlyMsg);
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.log('Firebase logout:', e);
    }
    setCurrentUser(null);
    setUserDoc(null);
    setRole(null);
    setDoctorProfile(null);
    setPatientProfile(null);
  };

  const setDemoUser = (targetRole: UserRole, profileId?: string) => {
    if (targetRole === 'doctor') {
      const match = INITIAL_DOCTORS.find((d) => d.id === profileId) || INITIAL_DOCTORS[0];
      setRole('doctor');
      setUserDoc({
        uid: match.id,
        email: match.email,
        role: 'doctor',
        hospitalId: match.hospitalId,
        displayName: match.name,
        createdAt: match.createdAt,
      });
      setDoctorProfile(match);
      setPatientProfile(null);
    } else if (targetRole === 'patient') {
      const match = INITIAL_PATIENTS.find((p) => p.id === profileId) || INITIAL_PATIENTS[0];
      setRole('patient');
      setUserDoc({
        uid: match.id,
        email: match.email || 'patient@meditwin.org',
        role: 'patient',
        displayName: match.name,
        createdAt: match.createdAt,
      });
      setPatientProfile(match);
      setDoctorProfile(null);
    } else {
      setRole('admin');
      setUserDoc({
        uid: 'admin_demo_1',
        email: 'admin@meditwin.org',
        role: 'admin',
        displayName: 'System Administrator',
        createdAt: new Date().toISOString(),
      });
      setDoctorProfile(null);
      setPatientProfile(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role,
        userDoc,
        doctorProfile,
        patientProfile,
        loading,
        signIn,
        signUp,
        resetPassword,
        signOut,
        logout: signOut,
        setDemoUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

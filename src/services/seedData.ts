import { doc, getDoc, setDoc, collection, getDocs, writeBatch } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Doctor, Patient, Visit } from '../types';

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc_1',
    email: 'dr.sharma@meditwin.org',
    name: 'Dr. Rajesh Sharma',
    hospitalId: 'HOSP-KAR-8821',
    specialty: 'Dermatology & Skin Digital Twins',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=250&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: 'doc_2',
    email: 'dr.ananya@meditwin.org',
    name: 'Dr. Ananya Gowda',
    hospitalId: 'HOSP-KAR-4412',
    specialty: 'Pediatric Dermatology',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813566-88855ce78907?auto=format&fit=crop&w=250&q=80',
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'pat_1',
    email: 'patient.suresh@gmail.com',
    name: 'Suresh Kumar',
    age: 42,
    gender: 'Male',
    phone: '+91 98450 12345',
    medicalHistory: ['Asthma', 'Mild Dust Allergies', 'Hypertension'],
    assignedDoctorId: 'doc_1',
    assignedDoctorName: 'Dr. Rajesh Sharma',
    currentCondition: 'Atopic Dermatitis (Eczema)',
    affectedArea: 'Left forearm flexural fold',
    status: 'monitoring',
    healingPercentage: 68,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'pat_2',
    email: 'priya.k@gmail.com',
    name: 'Priya Kulkarni',
    age: 29,
    gender: 'Female',
    phone: '+91 99001 88765',
    medicalHistory: ['Seasonal Rhinitis'],
    assignedDoctorId: 'doc_1',
    assignedDoctorName: 'Dr. Rajesh Sharma',
    currentCondition: 'Psoriasis Vulgaris',
    affectedArea: 'Right elbow extensor surface',
    status: 'stable',
    healingPercentage: 82,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'pat_3',
    email: 'ramesh.v@gmail.com',
    name: 'Ramesh Hegde',
    age: 56,
    gender: 'Male',
    phone: '+91 94481 33211',
    medicalHistory: ['Type 2 Diabetes'],
    assignedDoctorId: 'doc_1',
    assignedDoctorName: 'Dr. Rajesh Sharma',
    currentCondition: 'Acute Contact Dermatitis',
    affectedArea: 'Lower dorsum of right foot',
    status: 'critical',
    healingPercentage: 35,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const INITIAL_VISITS: Visit[] = [
  {
    id: 'v_101',
    patientId: 'pat_1',
    doctorId: 'doc_1',
    visitDate: '2026-07-02',
    dayNumber: 1,
    notes: 'Initial clinical presentation. Significant erythema and scaling observed.',
    healingPercentage: 20,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    bodyLocation: 'Left Forearm',
    prediction: {
      id: 'p_101',
      disease: 'Atopic Dermatitis (Eczema)',
      confidenceScore: 94.2,
      severity: 'High',
      urgencyLevel: 'Soon',
      explainability: [
        'Erythematous papules with excoriation marks observed in flexural areas.',
        'Slight lichenification consistent with chronic low-grade inflammation.'
      ],
      differentialDiagnoses: [
        { condition: 'Contact Dermatitis', probability: 18 },
        { condition: 'Psoriasis', probability: 10 }
      ],
      isMock: true,
      createdAt: '2026-07-02T10:00:00Z'
    },
    createdAt: '2026-07-02T10:00:00Z'
  },
  {
    id: 'v_102',
    patientId: 'pat_1',
    doctorId: 'doc_1',
    visitDate: '2026-07-09',
    dayNumber: 7,
    notes: 'Follow-up after topical emollient treatment. Inflammation decreased.',
    healingPercentage: 45,
    imageUrl: 'https://images.unsplash.com/photo-1612272240458-456592a65323?auto=format&fit=crop&w=600&q=80',
    bodyLocation: 'Left Forearm',
    prediction: {
      id: 'p_102',
      disease: 'Atopic Dermatitis (Resolving)',
      confidenceScore: 91.8,
      severity: 'Moderate',
      urgencyLevel: 'Routine',
      explainability: [
        'Reduced surface scaling and diminshed peripheral erythema.',
        'Good response to barrier restorative therapy.'
      ],
      differentialDiagnoses: [
        { condition: 'Contact Dermatitis', probability: 12 }
      ],
      isMock: true,
      createdAt: '2026-07-09T10:00:00Z'
    },
    createdAt: '2026-07-09T10:00:00Z'
  },
  {
    id: 'v_103',
    patientId: 'pat_1',
    doctorId: 'doc_1',
    visitDate: '2026-07-16',
    dayNumber: 14,
    notes: 'Day 14 evaluation. Skin barrier repair on target. Lesion area reduced by 60%.',
    healingPercentage: 68,
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    bodyLocation: 'Left Forearm',
    prediction: {
      id: 'p_103',
      disease: 'Atopic Dermatitis (Improving)',
      confidenceScore: 89.5,
      severity: 'Low',
      urgencyLevel: 'Routine',
      explainability: [
        'Minimal residual erythema with healthy re-epithelialization.',
        'Digital twin timeline shows clear positive response gradient.'
      ],
      differentialDiagnoses: [],
      isMock: true,
      createdAt: '2026-07-16T10:00:00Z'
    },
    createdAt: '2026-07-16T10:00:00Z'
  }
];

export async function seedFirestoreDatabase() {
  try {
    const doctorsSnap = await getDocs(collection(db, 'doctors'));
    if (!doctorsSnap.empty) {
      console.log('Firestore already seeded.');
      return;
    }

    const batch = writeBatch(db);

    // Seed doctors & users docs
    for (const doctor of INITIAL_DOCTORS) {
      const docRef = doc(db, 'doctors', doctor.id);
      batch.set(docRef, doctor);

      const userRef = doc(db, 'users', doctor.id);
      batch.set(userRef, {
        uid: doctor.id,
        email: doctor.email,
        role: 'doctor',
        hospitalId: doctor.hospitalId,
        displayName: doctor.name,
        createdAt: doctor.createdAt
      });
    }

    // Seed patients & users docs
    for (const patient of INITIAL_PATIENTS) {
      const patRef = doc(db, 'patients', patient.id);
      batch.set(patRef, patient);

      if (patient.email) {
        const userRef = doc(db, 'users', patient.id);
        batch.set(userRef, {
          uid: patient.id,
          email: patient.email,
          role: 'patient',
          displayName: patient.name,
          createdAt: patient.createdAt
        });
      }
    }

    // Seed admin user doc
    const adminUserRef = doc(db, 'users', 'admin_1');
    batch.set(adminUserRef, {
      uid: 'admin_1',
      email: 'admin@meditwin.org',
      role: 'admin',
      displayName: 'System Administrator',
      createdAt: new Date().toISOString()
    });

    // Seed visits
    for (const visit of INITIAL_VISITS) {
      const visitRef = doc(db, 'visits', visit.id);
      batch.set(visitRef, visit);
    }

    await batch.commit();
    console.log('Firestore successfully seeded with mock clinical data.');
  } catch (error) {
    console.warn('Unable to write seed data to Firestore (might be offline or rule restricted):', error);
  }
}

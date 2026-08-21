import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import fs from 'fs';

const firebaseConfig = JSON.parse(fs.readFileSync('firebase-applet-config.json', 'utf8'));
const options = {
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId,
};

const app = initializeApp(options);
const auth = getAuth(app);
const db = firebaseConfig.firestoreDatabaseId ? getFirestore(app, firebaseConfig.firestoreDatabaseId) : getFirestore(app);

async function seed() {
  console.log('Seeding mock users...');
  
  try {
    const phCred = await createUserWithEmailAndPassword(auth, 'admin@shootflow.com', 'Shootflow123!');
    await setDoc(doc(db, 'users', phCred.user.uid), { email: 'admin@shootflow.com', role: 'PHOTOGRAPHER' });
    await setDoc(doc(db, 'photographers', phCred.user.uid), {
      userId: phCred.user.uid,
      name: 'Alex Morgan',
      email: 'admin@shootflow.com',
      studioName: 'Zimozi ShootFlow Studio',
      role: 'Owner / Lead Photographer',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      rating: 4.9,
      reviewCount: 124,
      bio: 'Lead Photographer & Visual Artist. Over 8 years of experience capturing moments.',
      status: 'Active'
    });
    console.log('Created admin@shootflow.com');
  } catch (err: any) {
    console.log('Photographer exists:', err.message);
  }

  try {
    const cliCred = await createUserWithEmailAndPassword(auth, 'client@shootflow.com', 'Shootflow123!');
    await setDoc(doc(db, 'users', cliCred.user.uid), { email: 'client@shootflow.com', role: 'CLIENT' });
    await setDoc(doc(db, 'clients', cliCred.user.uid), {
      userId: cliCred.user.uid,
      name: 'Sarah Tan',
      email: 'client@shootflow.com',
      phone: '+65 9123 4567',
      totalProjects: 4,
      activeProjects: 2,
      completedProjects: 2,
      lastActivity: new Date().toISOString(),
      internalNotes: 'VIP Client. Prefers morning shoots.',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop'
    });
    console.log('Created client@shootflow.com');
  } catch (err: any) {
    console.log('Client exists:', err.message);
  }
  
  process.exit(0);
}

seed();

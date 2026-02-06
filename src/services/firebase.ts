import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDlnhJL2ujUiJV-_1sODVvmkaFYqhH4uPY",
  authDomain: "albumdefamilia-efd12.firebaseapp.com",
  projectId: "albumdefamilia-efd12",
  storageBucket: "albumdefamilia-efd12.firebasestorage.app",
  messagingSenderId: "388657883855",
  appId: "1:388657883855:web:1552f7cd5a8e35d9f665ba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth (deve vir DEPOIS do initializeApp)
export const auth = getAuth(app);
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBV28neqimnYLQ19XBeLy6fjXLAHVF7O4A",
  authDomain: "hackhthon-8f7de.firebaseapp.com",
  projectId: "hackhthon-8f7de",
  storageBucket: "hackhthon-8f7de.firebasestorage.app",
  messagingSenderId: "201386246446",
  appId: "1:201386246446:web:7deed6b2e84ceeea313abf",
  measurementId: "G-Q8Q6GNHJZP"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

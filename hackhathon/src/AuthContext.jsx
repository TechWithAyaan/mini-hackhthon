import { createContext, useContext, useEffect, useState } from "react"
import { auth, db } from "./firebase"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth"
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore"

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser]         = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        try {
          const snap = await getDoc(doc(db, "users", firebaseUser.uid))
          if (snap.exists()) setUserData(snap.data())
        } catch (err) {
          console.warn("Firestore user fetch error (check rules):", err.message)
        }
      } else {
        setUser(null)
        setUserData(null)
      }
      setLoading(false)
    })
    return unsub
  }, [])

  const signup = async (name, email, password, role) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    const data = { name, email, role, trustScore: 0, contributions: 0, createdAt: new Date().toISOString() }
    try {
      await setDoc(doc(db, "users", cred.user.uid), data)
    } catch (err) {
      console.warn("Firestore setDoc error (check rules):", err.message)
    }
    setUserData(data)
  }

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    try {
      const snap = await getDoc(doc(db, "users", cred.user.uid))
      if (snap.exists()) setUserData(snap.data())
    } catch (err) {
      console.warn("Firestore login fetch error (check rules):", err.message)
    }
  }

  const logout = () => signOut(auth)

  const updateIdentity = async (updates) => {
    if (!user) return false
    try {
      await updateDoc(doc(db, "users", user.uid), updates)
      setUserData(prev => ({ ...prev, ...updates }))
      // Option: also update Firebase auth profile name if name is changed
      if (updates.name) {
        await updateProfile(user, { displayName: updates.name })
      }
      return true
    } catch (err) {
      console.warn("Firestore updateDoc error:", err.message)
      return false
    }
  }

  return (
    <AuthContext.Provider value={{ user, userData, loading, signup, login, logout, updateIdentity }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

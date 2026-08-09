import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup,
  GoogleAuthProvider,
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from "../firebase.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up new user and save user document in Firestore
  async function signup(email, password, fullName, goal = 'Weight Loss') {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    const profileData = {
      uid: user.uid,
      email: user.email,
      fullName: fullName,
      goal: goal,
      role: 'user',
      createdAt: new Date().toISOString(),
      onboardingComplete: false,
    };

    try {
      await setDoc(doc(db, 'users', user.uid), profileData);
    } catch (err) {
      console.warn("Could not save profile to Firestore:", err.message);
    }

    setCurrentUser(user); // <--- Instantly updates state
    setUserProfile(profileData);
    return user;
  }

  // Log in existing user with Email/Password
  async function login(email, password) {
    const res = await signInWithEmailAndPassword(auth, email, password);
    const user = res.user;
    
    setCurrentUser(user); // <--- Instantly updates state

    try {
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserProfile(docSnap.data());
      } else {
        setUserProfile({
          uid: user.uid,
          email: user.email,
          fullName: user.displayName || 'Athlete',
          goal: 'Weight Loss',
          onboardingComplete: false,
        });
      }
    } catch (err) {
      console.warn("Firestore database offline or missing:", err.message);
      setUserProfile({
        uid: user.uid,
        email: user.email,
        fullName: user.displayName || 'Athlete',
        goal: 'Weight Loss',
        onboardingComplete: false,
      });
    }

    return user;
  }

  // Log in or Sign up with Google Popup
  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    const user = res.user;

    setCurrentUser(user); // <--- Instantly updates state

    // Check if user document already exists in Firestore
    try {
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        const profileData = {
          uid: user.uid,
          email: user.email,
          fullName: user.displayName || 'Athlete',
          goal: 'Weight Loss',
          role: 'user',
          createdAt: new Date().toISOString(),
          onboardingComplete: false,
        };
        await setDoc(docRef, profileData);
        setUserProfile(profileData);
      } else {
        setUserProfile(docSnap.data());
      }
    } catch (err) {
      console.warn("Could not sync Google user profile to Firestore:", err.message);
    }

    return user;
  }

  // Update user's goal in Firestore & State
  async function updateUserGoal(newGoal) {
    setUserProfile((prev) => (prev ? { ...prev, goal: newGoal } : prev));

    if (currentUser?.uid) {
      try {
        const userRef = doc(db, 'users', currentUser.uid);
        await updateDoc(userRef, { goal: newGoal });
      } catch (err) {
        console.warn("Could not update goal in Firestore:", err.message);
      }
    }
  }

  // Log out
  function logout() {
    setUserProfile(null);
    setCurrentUser(null);
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserProfile(docSnap.data());
          } else {
            setUserProfile({
              uid: user.uid,
              email: user.email,
              fullName: user.displayName || 'Athlete',
              goal: 'Weight Loss',
              onboardingComplete: false,
            });
          }
        } catch (err) {
          console.warn("Firestore read error on auth change:", err.message);
          setUserProfile({
            uid: user.uid,
            email: user.email,
            fullName: user.displayName || 'Athlete',
            goal: 'Weight Loss',
            onboardingComplete: false,
          });
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Provide user, loading state, and all auth methods
  const value = {
    user: currentUser,
    currentUser,
    userProfile,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    updateUserGoal,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
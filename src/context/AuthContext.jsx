import React, { createContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../utils/firebase';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Try to fetch additional user data (role, status) from Firestore
        let role = 'Student';
        let status = 'active';
        let college = 'Welcome to SecureShe';

        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            role = data.role || 'Student';
            status = data.status || 'active';
            college = data.college || 'Welcome to SecureShe';
          } else {
            // First time login (e.g. Google Sign-In) — create the user doc
            await setDoc(doc(db, 'users', currentUser.uid), {
              uid: currentUser.uid,
              name: currentUser.displayName || 'Guest User',
              email: currentUser.email,
              photoURL: currentUser.photoURL || null,
              role: 'Student',
              status: 'active',
              college: '',
              createdAt: new Date()
            });
          }
        } catch (err) {
          console.error('Error fetching user doc:', err);
        }

        setUser({
          uid: currentUser.uid,
          email: currentUser.email,
          name: currentUser.displayName || 'Guest User',
          photoURL: currentUser.photoURL,
          role,
          status,
          college
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signup = async (email, password, name) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });

    // Write user document to Firestore
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      uid: userCredential.user.uid,
      name: name,
      email: email,
      photoURL: null,
      role: 'Student',
      status: 'active',
      college: '',
      createdAt: new Date()
    });

    return userCredential.user;
  };

  const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = async () => {
    return await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    return await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, googleSignIn, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

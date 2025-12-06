import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.config';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  GoogleAuthProvider
} from 'firebase/auth';

// Create the AuthContext to provide authentication data to other components
export const AuthContext = createContext(null);

// Initialize Google Auth Provider
const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  // State to hold the authenticated user
  const [user, setUser] = useState(null);

  // State to track loading status during auth operations
  const [loading, setLoading] = useState(true);

  /**
   * Sign up a new user with email and password
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise}
   */
  const signUp = (email, password) => {
    // Don't set global loading for sign up to prevent flickering
    // Components can manage their own loading state
    return createUserWithEmailAndPassword(auth, email, password);
  };

  /**
   * Sign in an existing user with email and password
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise}
   */
  const signIn = (email, password) => {
    // Don't set global loading for sign in to prevent flickering
    // Components can manage their own loading state
    return signInWithEmailAndPassword(auth, email, password);
  };

  /**
   * Sign out the current user
   * @returns {Promise}
   */
  const logOut = () => {
    setLoading(true);
    return signOut(auth)
      .then((result) => {
        setLoading(false);
        return result;
      })
      .catch((error) => {
        setLoading(false);
        throw error;
      });
  };

  /**
   * Update the current user's display name and photo
   * @param {string} userName 
   * @param {string} image 
   * @returns {Promise}
   */
  const updateUserInfo = (userName, image) => {
    return updateProfile(auth.currentUser, {
      displayName: userName,
      photoURL: image,
    });
  };

  /**
   * Sign in with Google using a popup
   * @returns {Promise}
   */
  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  /**
   * useEffect to subscribe to Firebase auth state changes
   * This keeps the user state in sync with Firebase
   */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    // Cleanup the subscription on component unmount
    return () => unsubscribe();
  }, []);

  // Auth-related functions and states to be shared via context
  const userInfo = {
    signUp,
    signIn,
    logOut,
    updateUserInfo,
    googleSignIn,
    loading,
    user,
  };

  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

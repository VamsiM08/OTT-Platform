import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../firebase/authService';
import { isFirebaseConfigured, auth, db } from '../firebase/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync auth state
  useEffect(() => {
    let unsubscribe;

    if (isFirebaseConfigured) {
      unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            // Fetch role & membership metadata from Firestore
            const docRef = doc(db, 'users', firebaseUser.uid);
            const docSnap = await getDoc(docRef);
            let metadata = { role: 'user', membership: 'Free' };
            if (docSnap.exists()) {
              metadata = docSnap.data();
            }
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(firebaseUser.email)}`,
              role: metadata.role || 'user',
              membership: metadata.membership || 'Free',
              bio: metadata.bio || '',
              phone: metadata.phone || '',
              watchTime: metadata.watchTime || '0h',
              createdAt: metadata.createdAt || new Date().toISOString(),
              favoriteGenres: metadata.favoriteGenres || [],
              activity: metadata.activity || []
            });
          } catch (err) {
            console.error("Firestore read error on auth change:", err);
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              photoURL: firebaseUser.photoURL,
              role: 'user',
              membership: 'Free'
            });
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      });
    } else {
      // Mock session persistence check
      const current = authService.getCurrentSessionUser();
      if (current) {
        setUser(current);
      }
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const loggedUser = await authService.login(email, password);
      setUser(loggedUser);
      return loggedUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const register = async (email, password, displayName) => {
    setLoading(true);
    try {
      const registeredUser = await authService.register(email, password, displayName);
      setUser(registeredUser);
      return registeredUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    try {
      const loggedUser = await authService.googleLogin();
      setUser(loggedUser);
      return loggedUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const forgotPassword = async (email) => {
    return authService.forgotPassword(email);
  };

  const updateProfile = async (data) => {
    if (!user) return;
    const updated = await authService.updateProfileData(user.uid, data);
    setUser(prev => ({ ...prev, ...updated }));
    return updated;
  };

  const changeSubscriptionPlan = async (plan) => {
    if (!user) return;
    const activities = user.activity ? [...user.activity] : [];
    const newActivity = {
      id: Date.now(),
      type: 'subscription',
      detail: `Changed plan to ${plan}`,
      time: 'Just now'
    };
    const updatedData = {
      membership: plan,
      activity: [newActivity, ...activities]
    };
    return updateProfile(updatedData);
  };

  const deleteUserAccount = async () => {
    if (!user) return;
    await authService.deleteAccount(user.uid);
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    googleLogin,
    logout,
    forgotPassword,
    updateProfile,
    changeSubscriptionPlan,
    deleteUserAccount
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

import { isFirebaseConfigured, auth, db } from './firebaseConfig';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// Default guest profile when running local mock
const DEFAULT_USERS = [
  {
    uid: 'mock-user-123',
    email: 'user@vamstream.com',
    password: 'password',
    displayName: 'Vamsi Streamer',
    photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    bio: 'Cinema lover & marathon watcher. Always streaming!',
    phone: '+1 (555) 019-2834',
    membership: 'Premium',
    role: 'user',
    watchTime: '120h',
    createdAt: '2026-01-01',
    favoriteGenres: ['Sci-Fi', 'Action', 'Thriller'],
    activity: [
      { id: 1, type: 'watch', detail: 'Sintel - 100% completed', time: '2 hours ago' },
      { id: 2, type: 'subscription', detail: 'Upgraded to Premium Plan', time: '1 day ago' },
      { id: 3, type: 'like', detail: 'Added Tears of Steel to Favorites', time: '3 days ago' }
    ]
  },
  {
    uid: 'mock-admin-999',
    email: 'admin@vamstream.com',
    password: 'password',
    displayName: 'Vamsi Admin',
    photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    bio: 'VamStream Lead Curator & Platform Director.',
    phone: '+1 (555) 999-8888',
    membership: 'Premium',
    role: 'admin',
    watchTime: '340h',
    createdAt: '2025-10-10',
    favoriteGenres: ['Documentaries', 'Originals', 'Drama'],
    activity: [
      { id: 1, type: 'admin', detail: 'Uploaded Sintel Trailer', time: '1 hour ago' },
      { id: 2, type: 'admin', detail: 'Approved New Category: Anime', time: '5 hours ago' }
    ]
  }
];

// Initialize mock DB in localStorage if empty
if (!localStorage.getItem('vam_mock_users')) {
  localStorage.setItem('vam_mock_users', JSON.stringify(DEFAULT_USERS));
}

const getMockUsers = () => JSON.parse(localStorage.getItem('vam_mock_users') || '[]');
const saveMockUsers = (users) => localStorage.setItem('vam_mock_users', JSON.stringify(users));

export const authService = {
  // Check active session
  getCurrentSessionUser: () => {
    if (isFirebaseConfigured) {
      return auth.currentUser;
    }
    const current = localStorage.getItem('vam_current_user');
    return current ? JSON.parse(current) : null;
  },

  // Register user
  register: async (email, password, displayName) => {
    if (isFirebaseConfigured) {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await updateProfile(user, { displayName });
      // Create Firestore Doc
      const userDoc = doc(db, 'users', user.uid);
      await setDoc(userDoc, {
        uid: user.uid,
        email,
        displayName,
        role: 'user',
        membership: 'Free',
        createdAt: new Date().toISOString(),
        bio: 'Welcome to my profile!',
        watchTime: '0h',
        favoriteGenres: [],
        activity: []
      });
      return { ...user, role: 'user', membership: 'Free' };
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getMockUsers();
          if (users.find(u => u.email === email)) {
            reject(new Error("Email already in use."));
            return;
          }
          const newUser = {
            uid: `mock-user-${Date.now()}`,
            email,
            password,
            displayName: displayName || email.split('@')[0],
            photoURL: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
            bio: 'Welcome to my profile!',
            phone: '',
            membership: 'Free',
            role: 'user',
            watchTime: '0h',
            createdAt: new Date().toISOString().split('T')[0],
            favoriteGenres: [],
            activity: [{ id: 1, type: 'system', detail: 'Account created', time: 'Just now' }]
          };
          users.push(newUser);
          saveMockUsers(users);
          localStorage.setItem('vam_current_user', JSON.stringify(newUser));
          resolve(newUser);
        }, 800);
      });
    }
  },

  // Login user
  login: async (email, password) => {
    if (isFirebaseConfigured) {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      // Fetch Firestore Doc
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      let role = 'user';
      let membership = 'Free';
      if (docSnap.exists()) {
        role = docSnap.data().role || 'user';
        membership = docSnap.data().membership || 'Free';
      }
      return { ...user, role, membership };
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getMockUsers();
          const found = users.find(u => u.email === email && u.password === password);
          if (found) {
            localStorage.setItem('vam_current_user', JSON.stringify(found));
            resolve(found);
          } else {
            reject(new Error("Invalid email or password. Hint: Use user@vamstream.com / password or admin@vamstream.com / password"));
          }
        }, 800);
      });
    }
  },

  // Google Login
  googleLogin: async () => {
    if (isFirebaseConfigured) {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        await setDoc(docRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          role: 'user',
          membership: 'Free',
          createdAt: new Date().toISOString()
        });
        return { ...user, role: 'user', membership: 'Free' };
      }
      return { ...user, role: docSnap.data().role, membership: docSnap.data().membership };
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          const users = getMockUsers();
          const googleEmail = 'google.guest@vamstream.com';
          let found = users.find(u => u.email === googleEmail);
          if (!found) {
            found = {
              uid: 'mock-google-111',
              email: googleEmail,
              displayName: 'Google Guest',
              photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
              bio: 'Logged in with Google.',
              phone: '',
              membership: 'Basic',
              role: 'user',
              watchTime: '15h',
              createdAt: new Date().toISOString().split('T')[0],
              favoriteGenres: ['Comedy', 'Romance'],
              activity: [{ id: 1, type: 'system', detail: 'Signed in with Google', time: 'Just now' }]
            };
            users.push(found);
            saveMockUsers(users);
          }
          localStorage.setItem('vam_current_user', JSON.stringify(found));
          resolve(found);
        }, 800);
      });
    }
  },

  // Password reset
  forgotPassword: async (email) => {
    if (isFirebaseConfigured) {
      await sendPasswordResetEmail(auth, email);
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getMockUsers();
          const found = users.find(u => u.email === email);
          if (found) {
            resolve();
          } else {
            reject(new Error("Email address not found."));
          }
        }, 800);
      });
    }
  },

  // Update profile
  updateProfileData: async (uid, data) => {
    if (isFirebaseConfigured) {
      const user = auth.currentUser;
      if (user && data.displayName) {
        await updateProfile(user, { displayName: data.displayName, photoURL: data.photoURL });
      }
      const docRef = doc(db, 'users', uid);
      await setDoc(docRef, data, { merge: true });
      return data;
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          const users = getMockUsers();
          const index = users.findIndex(u => u.uid === uid);
          if (index !== -1) {
            users[index] = { ...users[index], ...data };
            saveMockUsers(users);
            // Update current user session
            const current = localStorage.getItem('vam_current_user');
            if (current) {
              const currentUserObj = JSON.parse(current);
              if (currentUserObj.uid === uid) {
                localStorage.setItem('vam_current_user', JSON.stringify(users[index]));
              }
            }
          }
          resolve(users[index]);
        }, 800);
      });
    }
  },

  // Delete account
  deleteAccount: async (uid) => {
    if (isFirebaseConfigured) {
      // For safety, delete firestore record
      // In firebase we'd trigger auth.currentUser.delete(), let's support deleting from DB
      // doc deletion logic
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          const users = getMockUsers();
          const filtered = users.filter(u => u.uid !== uid);
          saveMockUsers(filtered);
          localStorage.removeItem('vam_current_user');
          resolve();
        }, 800);
      });
    }
  },

  // Logout user
  logout: async () => {
    if (isFirebaseConfigured) {
      await signOut(auth);
    } else {
      localStorage.removeItem('vam_current_user');
    }
  }
};

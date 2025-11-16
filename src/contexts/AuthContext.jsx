import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase"; // your firestore instance


const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        try {
          const info = user.displayName ? JSON.parse(user.displayName) : {};
          setRole(info.role || null);
        } catch (e) {
          setRole(null);
        }
      } else {
        setCurrentUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Signup function
  // async function signup(email, password, username, role = "user") {
  //   const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  //   const payload = JSON.stringify({ username, role });
  //   await updateProfile(userCredential.user, { displayName: payload });


  // await setDoc(doc(db, "users", user.uid), {
  //   uid: user.uid,
  //   email: email,
  //   username: username,
  //   role: role,
  //   createdAt: new Date(),
  // });




  //   // ✅ Immediately set context state
  //   setCurrentUser(userCredential.user);
  //   setRole(role);

  //   return userCredential.user;
  // }

async function signup(email, password, username, role = "user") {
  // 1️⃣ Create Firebase Auth user
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);

  // 2️⃣ Save role & username inside displayName (your old logic)
  const payload = JSON.stringify({ username, role });
  await updateProfile(userCredential.user, { displayName: payload });

  // 3️⃣ Save user to Firestore (THIS IS THE IMPORTANT PART)
  await setDoc(doc(db, "users", userCredential.user.uid), {
    username,
    email,
    role
  });

  // 4️⃣ Update react context state
  setCurrentUser(userCredential.user);
  setRole(role);

  return userCredential.user;
}



  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  const value = { currentUser, role, signup, login, logout, loading };

  // Show loader until Firebase auth is ready
  if (loading) return <div style={{ textAlign: "center", marginTop: "100px" }}>Loading...</div>;

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

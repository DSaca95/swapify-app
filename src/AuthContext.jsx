// AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { auth, database } from "./firebase.js";
import { onAuthStateChanged, signOut as fbSignOut } from "firebase/auth";
import { ref, get } from "firebase/database";

const AuthContext = createContext(null);
const db = database;
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);        // Firebase user or null
  const [currentUserData, setCurrentUserData] = useState(null); // Profile (RTDB) or null
  const [ready, setReady] = useState(false);                    // First auth check done

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user ?? null);

      if (user) {
        try {
          const snap = await get(ref(db, `users/${user.uid}`));
          setCurrentUserData(snap.exists() ? snap.val() : null);
        } catch {
          setCurrentUserData(null);
        }
      } else {
        setCurrentUserData(null);
      }

      setReady(true);
    });

    return unsub;
  }, []);

  const signOut = async() => await fbSignOut(auth);

  return (
    <AuthContext.Provider value={{ currentUser, currentUserData, ready, signOut }}>
      {ready ? children : null}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

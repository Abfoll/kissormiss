import { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  useEffect(() => { storage.getToken().then(setToken); }, []);
  const signIn = async (value) => { await storage.setToken(value); setToken(value); };
  const signOut = async () => { await storage.clearToken(); setToken(null); };
  return <AuthContext.Provider value={{ token, signIn, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
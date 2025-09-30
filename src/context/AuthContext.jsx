import React, {createContext, useState} from 'react'
export const AuthContext = createContext(null)
export function AuthProvider({children}){
  const [user,setUser] = useState({id:'u1',name:'Demo User',email:'demo@example.com'})
  function login(creds){ setUser({id:'u1',name:'Demo User',email:creds.email}); return true }
  function logout(){ setUser(null) }
  return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>
}

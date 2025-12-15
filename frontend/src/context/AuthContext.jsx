import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(undefined) // undefined = loading, null = not authenticated

  useEffect(()=>{
    // Try to load session user from server
    (async ()=>{
      try{
        const resp = await api.get('/auth/me')
        if (resp.data && resp.data.user){
          setUser(resp.data.user)
          localStorage.setItem('user', JSON.stringify(resp.data.user))
        } else {
          setUser(null)
          localStorage.removeItem('user')
        }
        // finished loading
      }catch(e){
        setUser(null)
        localStorage.removeItem('user')
      }
    })()
  }, [])

  function login(user){
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  async function logout(){
    try{
      await api.post('/auth/logout')
    }catch(e){ /* ignore errors */ }
    localStorage.removeItem('user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }

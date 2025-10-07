import React, {createContext, useState, useContext} from "react";


const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || null)
const [user, setUser] = useState(null)

const login = (newToken, userData) => {
    setToken(newToken)
    setUser(userData)
    localStorage.setItem('token', newToken)
}

const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
}

return (
    <AuthContext.Provider value={{ token, user, login, logout}}>
        {children}
    </AuthContext.Provider>
)
}
import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext';


const UserContext = createContext(null)

export default function UserProvider({children}){
    const { user: authUser } = useAuth()
    const [user, setUser] = useState(null)
      const DEFAULT_AVATAR = "https://i.pravatar.cc/150?img=32"
    const updateUser = (partialData) => {
        setUser(prev => ({
        ...prev,
        ...partialData
        }))
    }   
    useEffect(() => {
    if (authUser) {
      setUser(authUser)
    } else {
      setUser(null)
    }
  }, [authUser]) // serve os dados de auth sempre que tiver alguma mudança
    
    const updatePassword = (currentPassword, newPassword) => {
        if (currentPassword != user.password) {
            return false
        }

        setUser(prev => ({
            ...prev,
            password: newPassword
        }))

        return true
    }
        const updateAvatar = (avatarBase64) => {
        updateUser({ avatar: avatarBase64 })
    }
  const value = {
    user,
    updatePassword,
    updateAvatar, 
    DEFAULT_AVATAR
  }
    return(
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    )
}
export function useContextUser (){
    const context = useContext(UserContext)
    if (!context) {
    throw new Error(' UseContextUser ser usado dentro de UserProvider')
  }

  return context
}
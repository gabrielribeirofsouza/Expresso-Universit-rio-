import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Login from './pages/login/Login.jsx'
import { AuthProvider } from './store/context/AuthContext.jsx'
import Home from './pages/home/Home.jsx'
import Event from './pages/eventSection/Event.jsx'
import Profile from './pages/profile/Profile.jsx'
import UserProvider from './store/context/UserContext.jsx'



const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />
  },
  {
    path: '/home',
    element: <Home />
  },
  {
    path: '/event',
    element: <Event />
  },
  {
    path: '/profile',
    element: <Profile />
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <UserProvider>
        <RouterProvider router={router}/>
      </UserProvider>
    </AuthProvider>
  </StrictMode>,
)

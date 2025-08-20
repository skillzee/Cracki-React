import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import { Toaster } from 'sonner'
import Register from './components/Register'
import { AuthProvider } from './utils/authContext.jsx'
import Navbar from './components/Navbar'
import PostsPage from './pages/PostsPage.jsx'

const App = () => {
  return (
    <AuthProvider>
    <Router>
      <Toaster richColors position="top-right"/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/home' element={<PostsPage/>}/>
        
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
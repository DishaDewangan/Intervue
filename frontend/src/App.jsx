import React from 'react'
import { Routes , Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { use } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { getCurrentUser } from './apis/user.api'
import Scorer from './pages/Scorer'
import { getResume } from './apis/resume.api'
import { useDispatch } from 'react-redux'
import { setResume } from './redux/resumeSlice'
import ResumeBuilder from './pages/ResumeBuilder'
import InterviewStart from './pages/InterviewStart'
import InterviewPage from './pages/InterviewPage'
import InterviewReport from './pages/InterviewReport'
import InterviewHistory from './pages/InterviewHistory'
import Roadmap from './pages/Roadmap'
import Billing from './pages/Billing'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [user,setUser]= useState(null)
  const [loading , setLoading] = useState(true)
  const dispatch = useDispatch()
  const location = useLocation()


  useEffect(()=>{

    const getUser = async () => {
      const data = await getCurrentUser()
      setUser(data?.user)
      setLoading(false)
    }

    getUser()

  },[])

  useEffect(()=>{

    const getResumeData = async()=>{
      const result = await getResume()
      dispatch(setResume(result?.data))
    }

    getResumeData()

  },[])


  if(loading){
    return(
      <div className="fixed top-0 left-0 w-full z-[9999]">
        <div className="h-1 bg-black animate-pulse w-full" />
      </div>
    )
  }

  return (
   <>
   <div className="fixed bottom-4 right-4 z-[9998]">
     <ThemeToggle />
   </div>

   <Routes>
    <Route path='/' element={
      user ? <Navigate to={location.state?.from || "/dashboard"} replace/> : <Home setUser={setUser}/>
      }/>

    <Route path='/home' element={<Home user={user} setUser={setUser}/>}/>

    <Route path='/dashboard' element={
      user ? <Dashboard user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/interview-history' element={
      user ? <InterviewHistory/>
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/scorer' element={
      user ? <Scorer user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/resume' element={
      user ? <ResumeBuilder user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/interview' element={
      user ? <InterviewStart user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/interview/:id' element={
      user ? <InterviewPage user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/interview/:id/report' element={
      user ? <InterviewReport user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/roadmap' element={
      user ? <Roadmap user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>

      <Route path='/billing' element={
      user ? <Billing user={user} setUser={setUser}/> 
      : <Navigate to="/" state={{ from: location.pathname }} replace/> }/>


   </Routes>
   </>
  )
}

export default App

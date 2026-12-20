import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login/Login'
import Register from '../pages/register/Register'
import ForgotPassword from '../pages/forgotpassword/Forgotpassword'
import AdminDashboard from '../pages/admindashboard/AdminDashboard'
import TeacherDashboard from '../pages/teacherdashboard/TeacherDashboard'

export default function Routing() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route  path="/admin-dashboard" element={<AdminDashboard/>}/>
        <Route path="/teacher-dashboard" element={<TeacherDashboard/>}/>
      </Routes>
    </div>
  )
}

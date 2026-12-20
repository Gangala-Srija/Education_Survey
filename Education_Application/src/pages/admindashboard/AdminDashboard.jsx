import React from 'react'
import Navigation from '../../components/Navigation'
import StudentForm from '../../components/StudentForm'


export default function AdminDashboard() {
  return (
    <div className='admin-container'>
    <Navigation/>
    <StudentForm/>
    </div>
  )
}

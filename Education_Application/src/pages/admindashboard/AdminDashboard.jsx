import React from 'react'
import Navigation from '../../components/Navigation'
// import StudentForm from '../../components/StudentForm'
import SlidBar from '../../components/SlidBar'


export default function AdminDashboard() {
  return (
    <div className='admin-container'>
    <Navigation dashboardPath="/admin-dashboard"/>
    <SlidBar/>
    </div>
  )
}

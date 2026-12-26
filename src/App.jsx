import DashboardLayout from './components/layout/DashboardLayout'
import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'


export default function App() {
  const [activePage,setActivePage] =useState("Dashboard")
  return (
    <div>
      <DashboardLayout>
        <Dashboard/>

      </DashboardLayout>
     
      
    </div>
  )
}

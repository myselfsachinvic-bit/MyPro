import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ShopList from './pages/ShopList'
import ShopDetail from './pages/ShopDetail'
import HairStyleGallery from './pages/HairStyleGallery'
import MyAppointments from './pages/MyAppointments'
import OwnerDashboard from './pages/OwnerDashboard'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/shops" element={<ShopList />} />
        <Route path="/shops/:shopId" element={<ShopDetail />} />
        <Route path="/styles" element={<HairStyleGallery />} />
        <Route path="/appointments" element={
          <ProtectedRoute role="CUSTOMER"><MyAppointments /></ProtectedRoute>
        } />
        <Route path="/owner" element={
          <ProtectedRoute role="SHOP_OWNER"><OwnerDashboard /></ProtectedRoute>
        } />
      </Routes>
    </>
  )
}

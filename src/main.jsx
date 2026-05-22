import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AuthProvider from './context/AuthProvider'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Route, createBrowserRouter, RouterProvider, createRoutesFromElements } from "react-router-dom";

import GuestOnly from './components/GuestOnly'
import Protected from './components/Protected'

import Layout from './pages/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CalendarPage from './pages/CalendarPage'
import CateringPage from './pages/CateringPage'
import ParkingPage from './pages/ParkingPage'
import WristBandsPage from './pages/WristBandsPage'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="log-in" element={
        <GuestOnly>
          <LoginPage />
        </GuestOnly>
      } />
      <Route path="register" element={
        <GuestOnly>
          <RegisterPage />
        </GuestOnly>
      } />
      <Route path="calendar" element={
        <Protected>
          <CalendarPage />
        </Protected>
      } />
      <Route path="wristbands" element={
        <Protected>
          <WristBandsPage />
        </Protected>
      } />
      <Route path="parking" element={
        <Protected>
          <ParkingPage />
        </Protected>
      } />
      <Route path="catering" element={
        <Protected>
          <CateringPage />
        </Protected>
      } />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
);

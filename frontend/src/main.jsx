import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavbarComponent from './landing/Navbar.jsx'
import FooterComponent from './landing/Footer.jsx'
import './index.css'
import HomePage from './landing/home/HomePage.jsx'
import SignupPage from './landing/signup/Signup.jsx'
import AboutPage from './landing/about/AboutPage.jsx'
import ProductPage from './landing/products/Product.jsx'
import PricingPage from './landing/pricing/PricingPage.jsx'
import SupportPage from './landing/support/SupportPage.jsx'
import NotFoundPage from './landing/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <div className="d-flex flex-column min-vh-100">
      <NavbarComponent />
      <main className="flex-grow-1">
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/signup' element={<SignupPage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/product' element={<ProductPage />} />
          <Route path='/pricing' element={<PricingPage />} />
          <Route path='/support' element={<SupportPage />} />
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </main>
      <FooterComponent />
    </div>
  </BrowserRouter>,
)

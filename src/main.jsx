import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Shortener from './pages/Shortener'
import Stats from './pages/Stats'
import RedirectPage from './pages/Redirect'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          <Route index element={<Shortener />} />
          <Route path='stats' element={<Stats />} />
          <Route path='r/:code' element={<RedirectPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)

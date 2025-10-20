import { useState } from 'react'
import './App.css'
import { useRegisterMutation } from './store/apislice';
import { Login } from './component/login';
import { Registration } from './component/registration';
import {BrowserRouter, Route, Routes, Navigate} from 'react-router-dom';
import { Navbar } from './component/navbar';
import { Home } from './component/Home';
import {Logout} from './component/logout'


function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Navigate to={'/login'} />}/>
        <Route path='/registration' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/logout' element={<Logout/>}/>
      </Routes>
    </div>

  )
}

export default App

import React from 'react';
import Home from './home/Home';

import {Routes,Route, Navigate} from "react-router-dom";
import Course from './courses/Course';
import Signup from './components/Signup';
import Login from './components/Login';
import {Toaster} from 'react-hot-toast';
import { useAuth } from './context/AuthProvider';
import Contact from './components/Contact';
import About from './components/About';
const App = () => {
  const [authUser,setAuthUser]=useAuth();
  console.log(authUser);
  return (
    <>
   

<div className='dark:bg-slate-900 dark:text-white'>
  <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/courses" element={authUser?<Course />:<Navigate to='/signup'/>} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/about" element={<About />} />

</Routes>
<Toaster />
</div>
    </>
  )
}

export default App

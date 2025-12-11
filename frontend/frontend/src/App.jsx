import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header.jsx';
import Footer from './components/Footer.jsx';
import Login from './components/Login.jsx';
import CreateEmployee from './components/CreateEmployee.jsx';
import EmployeeList from './components/EmployeeList.jsx';
import UpdateEmployee from './components/UpdateEmployee.jsx';
import { Navigate } from 'react-router-dom';

function PrivateRoute({children})
{
  return localStorage.getItem("logged") ? children :<Navigate to="/login"/>
}

function App() {
  return (
    <div className='bg-color'>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route exact path="/login" element={<Login/>} ></Route> 

        {/* Protected Pages */}
        <Route path="/" element={<PrivateRoute><EmployeeList/></PrivateRoute>}> </Route>
        <Route path="/add-emp" element={<PrivateRoute><CreateEmployee/></PrivateRoute>}></Route>
        <Route path="/update-emp/:id" element={<PrivateRoute><UpdateEmployee/></PrivateRoute>}></Route>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App

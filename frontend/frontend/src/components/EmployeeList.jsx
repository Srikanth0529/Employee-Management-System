import React from 'react'
import {useTypewriter} from 'react-simple-typewriter';
import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';
import EmployeeService from '../services/EmployeeService';


function EmployeeList() {

    const [employees,setEmployees]=useState([])


    useEffect(()=>{
      EmployeeService.getAllEmployees().then(res=>{
        setEmployees(res.data);
      })
    },[])

    const deleteEmployee =(id)=>{
        EmployeeService.deleteEmployee(id).then(res=>{
            EmployeeService.getAllEmployees().then(res=>{
                setEmployees(res.data);
            })
            .catch(error=>{
                console.log(error);
            })
        })
      }

    const [value] = useTypewriter({
        words: ["Detail's","Information","List"],
        loop: true,
        typeSpeed: 80,
        deleteSpeed: 140,
    });


  return (
    <div className="mt-5">
      <h2 className="mt-5 pt-3 text-center">Employee {value} </h2>
      <div className="container mt-3">
        <Link to="/add-emp" className="btn btn-secondary w-25 mb-2">AddEmployee</Link>
        <table className="table table-bordered table-striped">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Doj</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
                employees.map(emp =>{
                    return <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.doj}</td>
                                <td>{emp.dept.deptName}</td>
                                <td>{emp.dept.designation}</td>
                                <td>
                                    <Link to={`/update-emp/${emp.id}`} className="btn btn-info">Update</Link> 
                                    <button className='btn btn-danger ms-3' onClick={()=> deleteEmployee(emp.id)}> delete </button>

                                </td>
                           </tr>
                })
            }
        </tbody>
      </table>
      </div>
    </div>
  )
}

export default EmployeeList

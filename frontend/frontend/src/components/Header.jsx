import React from 'react'
import {useNavigate} from 'react-router-dom';

function Header() {


    const navigate = useNavigate();

    const handleLogOut = (e) => {
        e.preventDefault();
        localStorage.removeItem("logged");
        navigate("/login");
    }


  return (
    <nav className='navbar navbar-expand-lg navbar-light bg-light fixed-top'>
        <div className='container' >
            <a href="" className='navbar-brand fw-bold' >Srikanth Software Solutions</a>

            {localStorage.getItem("logged") &&
            <button className="btn btn-primary" onClick={handleLogOut}>
                LogOut
            </button>}
        </div>
    </nav>
  )
}

export default Header

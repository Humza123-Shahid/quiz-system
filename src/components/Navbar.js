import React,{useEffect} from 'react'
import { Link, useLocation, useNavigate} from "react-router-dom";

const Navbar = () => {
  let navigate=useNavigate();
  const handleLogout =()=>{
    localStorage.removeItem('token');
    localStorage.removeItem('cat');
    navigate('/login')
  }
  let location = useLocation()

  // useEffect(() => {
  //   // Google Analytics
  //   console.log(location.pathname);
  // }, [location]);
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid" >
            <Link className="navbar-brand" style={{color:"black"}} to="/">Quiz System</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                <Link className={`nav-link ${location.pathname==="/"? "active":""}`} style={{color:"black"}} aria-current="page" to="/">Home</Link>
                </li>
                <li className="nav-item">
                <Link className={`nav-link ${location.pathname==="/about"? "active":""}`} style={{color:"black"}} to="/about">About</Link>
                </li>
            </ul>
            {!localStorage.getItem('token')?<form className="d-flex" role="search">
                <Link className="btn btn-primary mx-1" to="/login" role="button">Login</Link>
                <Link className="btn btn-primary mx-1" to="/signup" role="button">Signup</Link>
            </form>:<button onClick={handleLogout}className='btn btn-primary'>Logout</button>}
            </div>
        </div>
    </nav>
  )
}

export default Navbar

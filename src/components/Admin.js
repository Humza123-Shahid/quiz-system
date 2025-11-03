import React,{ useEffect, useState} from 'react'

import { useNavigate,useLocation} from 'react-router-dom';
import ErrorMessage from './ErrorMessage';
import Sidebar from './Sidebar';
import AdminNavbar from './AdminNavbar';
import Footer from './Footer';
import Dashboard from './Dashboard';
import { Outlet } from "react-router-dom";

const Admin = (props) => {
  const location = useLocation();
  const [showToast,setShowToast]=useState(false)
      const [msg,setMsg]=useState('')
      const [type,setType]=useState('')
           const navigate = useNavigate();
      
useEffect(()=>{
    
      if(localStorage.getItem('token')){
        
        if(localStorage.getItem('utype')=="student")
        {
          navigate("/");
        }
        if (location.state?.loginSuccess) { 
          setShowToast(true);
          setMsg("Logged in Successfully")
          setType("success")
          setTimeout(()=>{
            setShowToast(false)
          },1500)
          window.history.replaceState({}, document.title); 
        }
         else if(location.state?.signUpSuccess)
         {
          setShowToast(true);
          setMsg("Account Created Successfully")
          setType("success")
          setTimeout(()=>{
            setShowToast(false)
          },1500)
         }
        //  if (sessionStorage.getItem("reloaded")=="false") {
        //  sessionStorage.setItem("reloaded", "true");
        //  window.location.reload();
        //  }
      }
      else
      {
        navigate("/login");
      }
      
    },[])
    
  return (
    <div className="d-flex">
      <ErrorMessage showToast={showToast} msg={msg} type={type}/>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: '100vh' }}>
        <AdminNavbar/>
        <Outlet/>
        <Footer />
      </div>
    </div>
  )
}

export default Admin

import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() 
{

  const navigate = useNavigate()

  const [formdata, setFormdata] = useState({
    //object
    //take data in admin entity
    username:"",
    password:""
  })
    
  function handleChange(e) //saving data in e object (e - event)
  {
    // alert(e.target.name)
    //console.log(e.target.value) 

    //to capture data entered in form/feild
    const {name, value} = e.target
    //formdata.username = value //without spread operator
    setFormdata({...formdata,[name]:value}) //spread operator - to copy existing data, can iterate form data likke string; name in [] , we pass the value dynamically
  
  }

  //function handleSubmit() //login operation
  const handleSubmit = async (e) => 
  {
    //e - event
    e.preventDefault()
    try
    {
    //to handle when we click submit
    //alert(formdata.username)
    // const response = axios.post("url", formdata)
    const response = await axios.post("http://localhost:1235/adminapi/login", formdata)
    if(response.status == 200)
    {
      //alert("Login Valid")
      sessionStorage.setItem("isAdmin", true)
      navigate("/admin/home")
      window.location.reload()
    }
    else
    {
      alert("Login Fail")
    }
    // else{
    //   // alert("Login Invalid")
    //   alert(e.response.data)
    // }
  }
    catch(err){
      //err - error
      alert(err.response.data)
    }
  }


  return (
    <div>
        <h2>Admin Login</h2>
        
        <form onSubmit={handleSubmit} >

            <label>UserName</label>
            {/*/onchange - while slect some thing in dropdown it will change */}
            <input type="text" name="username" onChange={handleChange} required/>
            <br/>
            <label>Password</label>
            <input type="password" name="password" onChange={handleChange} required/>
            <br/>
            <input type="submit" value="Login"/>


        </form>
    </div>
  )
}

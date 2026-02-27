import React from 'react'
import { Route, Routes, useNavigate, Link } from 'react-router-dom'
import AdminHome from './AdminHome'
import AddStudent from './AddStudent'
import ViewAllStudents from './ViewAllStudents'
import AdminLogin from '../pages/AdminLogin'

export default function AdminNavbar() {

    const navigate = useNavigate()

    const adminLogout = () => {
        sessionStorage.removeItem("isAdmin")
        navigate("/adminlogin")
        window.location.reload()
    }

  return (
    <div>

        <nav>
            <Link>Home</Link>
            <Link>Add Student</Link>
            <Link>View All Students</Link>

            <button onClick={adminLogout}>Logout</button>

        </nav>

        <Routes>
            <Route path="/admin/home" element={<AdminHome/>}/>
            <Route path="/admin/addstudent" element={<AddStudent/>} />
            <Route path='admin/viewallstudent' element={<ViewAllStudents/>}/>

            


        </Routes>
    </div>
  )
}

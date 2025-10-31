import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AuthRoute = () => {
  return  JSON.parse(localStorage.getItem("user")) ? <Outlet /> : <Navigate to={'/login'}/>
}

export default AuthRoute

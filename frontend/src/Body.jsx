import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import Footer from './components/Footer'
import { BASE_URL } from './utils/constants'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from './utils/userSlice';
import { Toaster } from "react-hot-toast";

const Body = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.user);
  const fetchUser = async () => {
    try {
      if(userData) return;
      const res = await axios.get(BASE_URL + "/profile/view", { withCredentials: true });
      dispatch(addUser(res.data));
    } catch (error) {
      if(error.response.status === 401) {
        navigate("/login");
      }
      console.log("ERROR : ", error.message);
    } 
  }
  useEffect(() => {
      fetchUser();
  }, []);
  return (
    <>
    <Navbar />
    <Outlet />
    <Footer />
    </>
  )
}

export default Body
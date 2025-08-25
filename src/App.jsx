import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import {Header, Footer} from './components/index'
import authService from "./appwrite/auth"
import { login, logout } from './store/authSlice'
import { Outlet } from 'react-router-dom'
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true)

  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentuser().then((data) => {
      if(data) {
        dispatch(login({data}))
      } else {
        dispatch(logout());
      }
    }).finally(() => setLoading(false))
  }, [])


  return !loading ? (
    <div>
      <Header/>
      <main>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  ) : <div className='text-center'>Loading...</div>
}

export default App

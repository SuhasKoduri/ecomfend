import { useEffect } from 'react'
import Cookies from "js-cookie"
import { useContext } from 'react'
import Ct from './Ct'
import { useNavigate } from 'react-router-dom'
const Logout = () => {
    let obj=useContext(Ct)
    let navigate=useNavigate()
    useEffect(()=>{
        Cookies.remove("lg")
        obj.stateUpd({"token":"","name":"","_id":"","role":""})
        navigate("/")
    },[])
  return (
    <div>
      
    </div>
  )
}

export default Logout

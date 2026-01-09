import { useContext, useState } from "react"
import Ct from "./Ct"
import Cookies from "js-cookie"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Login = () => {
  let [data, setData] = useState({"_id": "", "pwd": ""})
  let [msg, setMsg] = useState("") 
  let obj = useContext(Ct)
  let navigate = useNavigate()

  let fun = (e) => setData({...data, [e.target.name]: e.target.value})

  let login = () => {
    axios.post("https://ecombkend.onrender.com/login", data).then((res) => {
      setMsg(res.data.msg)
      if(res.data.token)
      {
        obj.stateUpd(res.data)
        Cookies.set("lg", JSON.stringify(res.data))
        navigate("/")
      }
    })
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">User Login</h2>
        {msg && <div className="login-msg">{msg}</div>}
        <div className="login-row">
          <label>Email</label>
          <input className="login-input" type="text" name="_id" value={data._id} placeholder="Enter Your Email_ID" onChange={fun}/>
        </div>
        <div className="login-row">
          <label>Password</label>
          <input className="login-input" type="password" name="pwd" value={data.pwd} placeholder="Enter Your Password" onChange={fun}/>
        </div>
        <button className="login-btn" onClick={login}>Login</button>
      </div>
    </div>
  )
}

export default Login

import { useState } from "react"
import axios from "axios"

const Reg = () => {
    let [data,setData]=useState({"_id":"","name":"","pwd":"","phno":"","role":""})
    let [msg,setMsg]=useState("")

    let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }

    let register=()=>{
        axios.post("https://ecombkend.onrender.com/reg",data).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg==="User Registration Successful"){
                setData({"_id":"","name":"","pwd":"","phno":"","role":""})
            }
        })
    }

    return (
        <div className="reg-container">
            <div className="reg-card">
                <h2 className="reg-title">User Registration</h2>
                {msg && <div className="reg-msg">{msg}</div>}
                <div className="reg-row">
                    <label>Email</label>
                    <input className="reg-input" type="text" placeholder="Enter Email_id" name="_id" onChange={fun} value={data._id}/>
                </div>
                <div className="reg-row">
                    <label>Name</label>
                    <input className="reg-input" type="text" placeholder="Enter Name" name="name" onChange={fun} value={data.name}/>
                </div>
                <div className="reg-row">
                    <label>Phone Number</label>
                    <input className="reg-input" type="text" placeholder="Enter Phone Number" name="phno" onChange={fun} value={data.phno}/>
                </div>
                <div className="reg-row">
                    <label>Password</label>
                    <input className="reg-input" type="password" placeholder="Enter Password" name="pwd" onChange={fun} value={data.pwd}/>
                </div>
                <div className="reg-row">
                    <label>Role</label>
                    <select className="reg-select" name="role" value={data.role} onChange={fun}>
                        <option value="" disabled>--Select Role--</option>
                        <option value="emp">User</option>
                        <option value="seller">Seller</option>
                    </select>
                </div>
                <button className="reg-btn" onClick={register}>Register</button>
            </div>
        </div>
    )
}

export default Reg

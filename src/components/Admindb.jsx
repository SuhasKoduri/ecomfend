import { useEffect, useState } from "react"
import axios from "axios"
import Cookies from "js-cookie"
import { useNavigate } from "react-router-dom"
const Admindb = () => {
    let [data,setData]=useState([])
    let [f,setF]=useState(true)
    let [con,setCon]=useState({})
    let navigate=useNavigate()
    useEffect(()=>{
        let x=Cookies.get("lg")
        if(x!=undefined)
        {
            let z=JSON.parse(x)
            setCon(z)
            if(z.role!="admin")
            {
              navigate("/")  
            }
        }
        else{
            navigate("/")
        }
        axios.get("https://ecombkend.onrender.com/penemp").then((res)=>{
            setData(res.data)
        })
    },[f])
    let accept=(uid)=>{
        axios.post("https://ecombkend.onrender.com/updst",{"status":"accepted","_id":uid}).then(()=>{
            setF(!f)
        })
    }
    let reject=(uid)=>{
        axios.post("https://ecombkend.onrender.com/updst",{"status":"rejected","_id":uid}).then(()=>{
            setF(!f)
        })
    }
    
  return (
    <div className="admin-container">
  {data.length === 0 && <h1 className="no-data">No Pending Employees To Be Accepted</h1>}
  {data.length !== 0 &&
    <div className="employees-grid">
      {data.map((emp) => {
        return (
          <div className="employee-card" key={emp._id}>
            <h4 className="employee-id">{emp._id}</h4>
            <p className="employee-role">{emp.role}</p>
            <div className="employee-actions">
              <button className="btn accept-btn" onClick={() => accept(emp._id)}>Accept</button>
              <button className="btn reject-btn" onClick={() => reject(emp._id)}>Reject</button>
            </div>
          </div>
        );
      })}
    </div>
  }
</div>

  )
}

export default Admindb

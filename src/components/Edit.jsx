import { useEffect, useState } from 'react'
import Cookies from "js-cookie"
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const Edit = () => {
    let [log,setLog]=useState({})
    let navigate=useNavigate()
    let [msg,setMsg]=useState("")
    let {pid}=useParams()
    const [data, setData] = useState({_id:parseInt(pid),title: "",price: "",desc: "",cat: ""});
    let [data1,setData1]=useState({_id:parseInt(pid),img: null})
    useEffect(()=>{
        let x=Cookies.get("lg")
        if(x!=undefined)
        {
          let cd=JSON.parse(x)
            setLog(cd)
            if( cd.role=="emp")
            {
              navigate("/")
            }
        }
        else{
            navigate("/")
        }
        axios.get(`https://ecombkend.onrender.com/getprod/${parseInt(pid)}`).then((res)=>{
            setData(res.data)
        })
    },[])

     const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const handleFile = (e) => {
    setData1({img: e.target.files[0] });
  };

  let upddet=()=>{
    axios.post("https://ecombkend.onrender.com/upddet",data).then((res)=>{
      setMsg(res.data.msg)
    })
  }

  let updimg=()=>{
    let fd = new FormData();

  fd.append("_id", pid);        // VERY IMPORTANT
  fd.append("img", data1.img); // file
    axios.post("https://ecombkend.onrender.com/updimg",fd).then((res)=>{
      setMsg(res.data.msg)
    })
  }
  
  return (
    <div className="container">
      <div className="form-card">
        <h2 className="form-title">UPDATE PRODUCT DETAILS</h2>
        {msg && <p className="form-msg">{msg}</p>}

        <div className="form-row">
          <label htmlFor="title">Product Name</label>
          <input
            id="title"
            type="text"
            name="title"
            value={data.title}
            onChange={handleChange}
            placeholder="Enter product name"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <label htmlFor="desc">Description</label>
          <textarea
            id="desc"
            name="desc"
            value={data.desc}
            onChange={handleChange}
            placeholder="Enter product description"
            className="form-textarea"
          />
        </div>

        <div className="form-row">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            type="text"
            name="price"
            value={data.price}
            onChange={handleChange}
            placeholder="Enter product price"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <label htmlFor="cat">Category</label>
          <select
            id="cat"
            name="cat"
            value={data.cat}
            onChange={handleChange}
            className="form-select"
          >
            <option value="" disabled>
              --Select Category--
            </option>
            <option value="mobiles">Mobiles</option>
            <option value="cloths">Cloths</option>
            <option value="accessories">Accessories</option>
            <option value="computers">Computers</option>
          </select>
        </div>

        <button onClick={upddet}>Update Details</button>

        <div className="form-row">
          <label htmlFor="img">Product Image</label>
          <input
            id="img"
            type="file"
            name="img"
            onChange={handleFile}
            accept=".jpeg,.png,.jpg"
            className="form-file"
          />
        </div>
        <button onClick={updimg}>Update Img</button>
      </div>
    </div>
  )
}

export default Edit

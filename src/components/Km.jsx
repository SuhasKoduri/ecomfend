import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Cookies from "js-cookie"
import { Rating } from '@mui/material'
import StarIcon from '@mui/icons-material/Star'
const Km = () => {
  let { pid } = useParams()
  const [data, setData] = useState({
    _id: parseInt(pid),
    title: "",
    price: "",
    desc: "",
    cat: "",
    img: "",
    com: []
  });
  let [con,setCon]=useState({})
  let [f,setF]=useState(true)

  useEffect(() => {
    axios.get(`https://ecombkend.onrender.com/getprod/${parseInt(pid)}`)
      .then((res) => setData(res.data))

      let x=Cookies.get("lg")
      if(x!=undefined)
      {
        setCon(JSON.parse(x))
      }
  }, [f])

 const [cmt, setCmt] = useState({ uid: "", com: "", rt: "" })

useEffect(() => {
  if(con._id){
    setCmt(prev => ({ ...prev, uid: con._id }))
  }
}, [con])

    let fun=(e)=>{
        setCmt({...cmt,[e.target.name]:e.target.value})
    }

    let addcmt=(pid)=>{
        axios.post("https://ecombkend.onrender.com/addcmt",{"_id":pid,"com":cmt}).then(()=>{
            setCmt({ uid: "", com: "", rt: "" })
            setF(!f)
        })
    }
  return (
    <div className="km-page">
      <div className="km-product-detail">
        {/* Product Image */}
        <div className="km-img-wrapper">
          <img className="km-img" src={`https://ecombkend.onrender.com/${data.img}`} alt={data.title} />
        </div>

        {/* Product Info */}
        <div className="km-info">
          <h1 className="km-title">{data.title}</h1>
          <p className="km-category"><strong>Category:</strong> {data.cat}</p>
          <p className="km-price"><strong>Price:</strong> ₹{data.price}</p>
          <p className="km-desc">{data.desc}</p>

          <div className="km-comments-section">
            <h2 className="km-comments-title">Comments</h2>
            {(!data.com || data.com.length === 0) && <p className="km-no-comments">No comments available</p>}
            {data.com && data.com.length > 0 && data.com.map((scom, index) => (
              <div key={index} className="km-comment">
                <h1>{scom.uid}</h1>
                <p>{scom.com}</p>
                <div className="rt"><Rating name="rt" value={scom.rt} precision={0.5} icon={<StarIcon fontSize="inherit" />}/><p>({scom.rt})</p></div>
              </div>
            ))}
          </div>
          {
            (con.token!=undefined)&&<div>
                <textarea name="com" value={cmt.com} onChange={fun}></textarea>
                 <h3>Rate this product:</h3>
                 <Rating name="rt" value={cmt.rating} precision={0.5}  onChange={fun}
        icon={<StarIcon fontSize="inherit" />}  // optional custom icon
      />
      <p>Your rating: {cmt.rt}</p>
      <button onClick={()=>addcmt(data._id)}>Add Comment</button>
    </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Km

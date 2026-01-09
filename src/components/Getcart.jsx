import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { useNavigate } from "react-router-dom"
import axios from "axios"
const Getcart = () => {
    let [con,setCon]=useState({})
    let [data,setData]=useState([])
    let navigate=useNavigate()
    let [f,setF]=useState(true)
    useEffect(() => {
  const x = Cookies.get("lg");
  if (!x) {
    navigate("/login");
    return;
  }

  const z = JSON.parse(x);
  setCon(z);

  if (!z.token) {
    navigate("/login");
    return;
  }
   axios.get(`https://ecombkend.onrender.com/getcart/${z._id}`)
    .then((res) => {
        setData(res.data)})
    .catch(err => console.log(err));
}, [f]);

console.log(data);

  return (
  <div className="getcart-container">
    {data.length === 0 && <h1 className="getcart-empty">CART EMPTY</h1>}
    {data.length !== 0 && (
      <div className="getcart-items">
        {data.map((prod) => (
          <div className="cart-item" key={prod._id}>
            <img src={`https://ecombkend.onrender.com/${prod.img}`} alt={prod.title} />
            <div className="details">
            <h3>{prod.title}</h3>
            <h5>₹{prod.price}</h5>
            <div className="cart-qty">
              <button onClick={()=>{axios.get(`https://ecombkend.onrender.com/dec/${prod._id}`).then(()=>setF(!f))}}>-</button>
              <span>{prod.qty}</span>
              <button onClick={()=>{axios.get(`https://ecombkend.onrender.com/inc/${prod._id}`).then(()=>setF(!f))}}>+</button>
            </div>
            <p>{prod.cat}</p>
            <p>ITEM TOTAL:{prod.qty*prod.price}</p>
          </div>
          </div>
        ))}
      </div>
    )}
    {data.length!=0 && <h2 className="ct">Cart Total: ₹{data.reduce((t, prod) => t + (prod.qty * prod.price), 0)
  }
</h2>}

  </div>
)

}

export default Getcart

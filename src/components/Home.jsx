import { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie"
import { useNavigate } from "react-router-dom";
import { Rating } from '@mui/material'
import StarIcon from '@mui/icons-material/Star'
import SearchIcon from "@mui/icons-material/Search";

const Home = () => {
  const [data, setData] = useState([]);
  let [log,setLog]=useState({"token":"","role":""})
  let navigate=useNavigate()
  let [f,setF]=useState(true)
  let [ser,setSer]=useState("")
  let [fil,setFil]=useState({"cat":"","price":"","rt":""})
  useEffect(() => {
      let x=Cookies.get("lg")
      if(x!=undefined)
      {
        setLog(JSON.parse(x))
      }
      
    axios
      .get("https://ecombkend.onrender.com/getprods")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, [f]);
  let del=(pid)=>{
    axios.get(`https://ecombkend.onrender.com/del/${parseInt(pid)}`).then(()=>{
      setF(!f)
    })
  }

  let addcart=(prod)=>{
    if(log.token=="")
    {
      navigate("/login")
    }
    else{
      axios.post("https://ecombkend.onrender.com/addcart",{"pid":parseInt(prod._id),"uid":log._id,"price":prod.price,"img":prod.img,"title":prod.title,"cat":prod.cat}).then(()=>{
        setF(!f)
      })
    }
  }
  let updfil=(e)=>{
    setFil({...fil,[e.target.name]:e.target.value})
  }

  let applyfil=()=>{
    axios.post("https://ecombkend.onrender.com/fil",fil).then((res)=>{
      setData(res.data)
    })
  }
  return (
    <div className="home-container">
  {data.length === 0 ? (
    <h1 className="no-products">No Products To Display</h1>
  ) : (
    <div className="products-grid">
      <div className="search-bar">
      <input type="text" name="search" value={ser} onChange={(e)=>{setSer(e.target.value)
        console.log(e.target.value)
      }}/>
      <SearchIcon 
      onClick={() => {
        axios.post("https://ecombkend.onrender.com/ser",{"ser":ser}).then((res)=>{
        setData(res.data)
      })}}
      style={{ cursor: "pointer" }}
      />
      </div>
      <div>
        <h5>Filters</h5>
        <div className="categories">
          <label htmlFor="cat">Categories</label>
          <select name="cat" onChange={updfil} value={fil.cat}>
            <option value="" disabled>--select--</option>
            <option value="mobiles">Mobiles</option>
            <option value="computers">Computers</option>
            <option value="accessories">Accessories</option>
            <option value="cloths">Clothes</option>
          </select>
        </div>
        <div className="price-range">
          <label htmlFor="price">Price</label>
          <select name="price"onChange={updfil} value={fil.price}>
            <option value="" disabled>--select--</option>
            <option value="5000">less than 5000</option>
            <option value="10000">less than 10000</option>
            <option value="20000">less than 20000</option>
            <option value="30000">less than 30000</option>
          </select>
        </div>
        <div className="rating-range">
          <label htmlFor="rt">Rating</label>
          <select name="rt" onChange={updfil} value={fil.rt}>
            <option value="" disabled>--select--</option>
            <option value="3">greater than 3</option>
            <option value="3.5">greater than 3.5</option>
            <option value="4">greater than 4</option>
            <option value="4.5">greater than 4.5</option>
          </select>
        </div>
        <button onClick={applyfil}>Apply Filters</button>
        <button onClick={()=>{setFil({"cat":"","price":"","rt":""})
      setF(!f)}}>Clear Filters</button>
      </div>
      {data.map((prod) => (
        <div className="product-card" key={prod._id}>

          {/* LEFT IMAGE */}
          <div className="left">
            <div className="product-img-wrapper">
              <img
                className="product-img"
                src={`https://ecombkend.onrender.com/${prod.img}`}
                alt={prod.title}
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="right">

            <h3 className="product-title">{prod.title}</h3>

            <p className="product-price">Price: ₹{prod.price}</p>

            <div className="rt rating-row">
              <Rating
                value={prod.rating}
                icon={<StarIcon fontSize="inherit" />}
              />
              <p>({prod.rating})</p>
            </div>

            {/* TOP BUTTONS */}
            <div className="btn-top btn-row">
              {log.token != "" &&
                (log.role == "admin" || log.role == "seller") &&
                (log.role == "admin" || log._id == prod.sid) && (
                  <button onClick={() => navigate(`/edit/${prod._id}`)}>
                    Edit
                  </button>
                )}

              {log.token != "" &&
                (log.role == "admin" || log.role == "seller") &&
                (log.role == "admin" || log._id == prod.sid) && (
                  <button onClick={() => del(prod._id)}>Delete</button>
                )}
            </div>

            {/* BOTTOM BUTTONS */}
            <div className="btn-bottom btn-row">
              <button onClick={() => navigate(`/km/${prod._id}`)}>
                Know More
              </button>
              <button onClick={() => addcart(prod)}>
                Add Cart
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>
  )}
</div>

  );
};

export default Home;

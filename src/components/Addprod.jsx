import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import Cookies from "js-cookie"
import { useNavigate } from "react-router-dom";
const Addprod = () => {
  let navigate=useNavigate()
  let [user,setUser]=useState({})
useEffect(()=>{
    let x=Cookies.get("lg")
    if(x!=undefined)
    {
        setUser(JSON.parse(x))
    }
    else{
        navigate("/login")
    }
},[])
const [data, setData] = useState({
    title: "",
    price: "",
    desc: "",
    cat: "",
    img: null
  });
  const [msg, setMsg] = useState("");
  const [imgPreview, setImgPreview] = useState(null);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const handleFile = (e) => {
    setData({ ...data, img: e.target.files[0] });
    setImgPreview(URL.createObjectURL(e.target.files[0]));
  };

  const addprod = () => {
    if (!data.img) return alert("Please select an image");

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("desc", data.desc);
    formData.append("price", data.price);
    formData.append("img", data.img);
    formData.append("cat", data.cat);
    formData.append("sid",user._id);

    axios
      .post("https://ecombkend.onrender.com/addprod", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      .then((res) => {
        setMsg(res.data.msg);
        if (res.data.msg === "Product Added Successful") {
          setData({ title: "", price: "", desc: "", img: null, cat: "" });
          setImgPreview(null);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2 className="form-title">Add New Product</h2>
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

        <div className="form-row">
          <label htmlFor="img">Product Image</label>
          <input
            id="img"
            type="file"
            name="img"
            onChange={handleFile}
            accept=".jpeg,.png,.jpg,.webp"
            className="form-file"
          />
          {imgPreview && <img src={imgPreview} alt="Preview" className="img-preview" />}
        </div>

        <button onClick={addprod} className="btn-submit">
          Add Product
        </button>
      </div>
    </div>
  );
};

export default Addprod;

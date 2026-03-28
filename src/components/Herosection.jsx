import "../styles/herosection.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";

export default function Herosection() {
  const navigate=useNavigate();
  let [message,setmessage]=useState(false);
  async function itemclickhandle(type){
    let token=localStorage.getItem("token");
    if(!token){
      setmessage(true);
      setTimeout(() => {
        setmessage(false);
      }, 6000);
      return;
    }
    try {
    const decoded = jwtDecode(token);

    // check expiry
    alert("checking expiry")
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("token"); // cleanup expired token
      setmessage(true);
      return;
    }
    alert("token detected!")
    navigate(`/reportitem/${type}`);
    return;
    }catch (err) {
      // invalid token format
      localStorage.removeItem("token");
      setmessage(true);
    }
  }
  console.log("rendering herosection");
  
  return (
    <div className="hero">
      {message&&(<div className="toast">Please login first</div>)}
      <h1 className="hero__title">Welcome to Lost & Found!</h1>

      <p className="hero__subtitle">
        Find or report lost and found items easily.
      </p>

      <div className="hero__divider"></div>

      <div className="hero__actions">
        <button className="hero__btn hero__btn--lost" name="lostbtn" onClick={()=>itemclickhandle("lost")}>
          <FaSearch />
          Report Lost Item
          <FaArrowRight />
        </button>

        <button className="hero__btn hero__btn--found" name="foundbtn" onClick={()=>itemclickhandle("found")}>
          <FaSearch />
          Report Found Item
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}
const API_URL=import.meta.env.VITE_API_URL
import {Link} from 'react-router-dom'
import '../styles/login.css'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
export function Login(){
    const navigate=useNavigate();
    let [myerror,setmyerror]=useState("");
    let [mymsg,setmymsg]=useState("");
    let [formdata,setformdata]=useState({username:"",password:""});
    let formact=API_URL+"users/login";
    function handleChange(e){
        console.log(e.target.name,":",e.target.value);
        setformdata({...formdata,[e.target.name]:e.target.value})
    }
    async function formHandler(event){
        event.preventDefault();
        console.log("formHandler entered");
        console.log("formdata:",formdata);
        if(formdata.username.length>20||formdata.username.length<5){
            setmyerror("username should be between 5 to 20 characters!");
            return;
        }
        try{
            const formbody=new URLSearchParams(formdata);
            let response=await fetch("http://localhost:8000/users/login",{
                method:"POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body:formbody.toString()
            });
            const data=await response.json();
            console.log("success:",data);
            localStorage.setItem("token",data.token);
            if(response.status<300){
                setmymsg("login successful")
            }
            console.log("token set in localstorage:",localStorage.getItem("token"))
            alert(localStorage.getItem("token"))
            
            navigate("/");
        }
        catch(err){
            console.log(err);
            setformdata(err.message);
        }
    }
    return(
        <div className='auth-container'>
        <p className='auth-switch'>Dont have an account? <Link to="/signup">Sign up</Link></p>
        {myerror!==""? <p>{myerror}</p>:<></>} 
        {mymsg !=="" ? <p>{mymsg}</p>:<></>}
        <div>
            <div className='auth-header'><div className='logo-circle'></div> <h2>Lost And Found</h2></div>
            <form  onSubmit={formHandler} className='auth-form'>
            <label htmlFor="username">Enter your name</label>
            <input type="text" placeholder="Username" id="username" required value={formdata.username} onChange={handleChange} name='username'/> <br />
            <label htmlFor="passowrd">Enter your password</label>
            <input type="password" placeholder="password" id="password" required value={formdata.password} onChange={handleChange} name="password"/>
            <button type="submit">Login</button>
            </form>
        </div>
        </div>
    )
}

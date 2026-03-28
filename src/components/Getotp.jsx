import { useState } from "react";
const API_URL=import.meta.env.VITE_API_URL

export function Getotp(){
    let [formdata,setformdata]=useState({username:"",password:"",emailid:"",mis:"",cnfpassword:""});
    let [myerror,setmyerror]=useState("");
    let [mymsg,setmymsg]=useState("");
    let [gototp,setgototp]=useState(false);
    let [otp,setotp]=useState("");
    let formact=API_URL+"/users/getotp";
    function handleChange(e){
        setformdata({...formdata,[e.target.name]:e.target.value});
        console.log(e.target.name+":"+e.target.value)
    }
    async function formHandler(e){
        setformdata({...formdata,mis:Number(mis)});
        e.preventDefault();
        if(formdata.username.length>20||formdata.username.length<5){
            setmyerror("username must be between 5 and 20 characters long!")
            return;
        }
        if(formdata.password!=formdata.cnfpassword){
            setmyerror("password and confirm password must match exactly!");
            return;
        }
        if(!formdata.emailid||!isValidEmail(formdata.emailid)){
            setmyerror("valid email is required!");
            return;
        }
        if(formdata.mis.length!=9){
            setmyerror("mis invalid!:"+formdata.mis);
            return;
        }
        try{
            let sendformdata=new URLSearchParams(formdata);
            let response=await fetch(formact,{
                method:"POST",
                headers:{
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body:sendformdata.toString()
            })
            const data=await response.json();
            if(response.status>250){
                setmyerror("backend responeded with error:"+data.message);
                return;
            }
            console.log("success:",data);
            setgototp(true);
            return;
        } catch(err){
            console.log(err);
            setmyerror(err.message);
        }
        
    }
    async function otpformhandler(e){
        e.preventDefault();
        let numotp=Number(otp)
        let senddata=new URLSearchParams({username:formdata.username,otp:numotp});
        let response=await fetch(API_URL+"/users/signup",{
            method:"POST",
            headers:{
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body:senddata.toString()
        });
        
        const data=await response.json();
        if(response.status>250){
            setmyerror("otp submission failed"+data.message);
            return;
        }
        localStorage.setItem("token",data.token);
        setmymsg("signup successful!")
        console.log("token is:",localStorage.getItem("token"))
        
    }
    return(
        <>
        {myerror ? <p>{myerror}</p>: <></>}
        {mymsg ? <p>{mymsg}</p>: <></>}
        {
            gototp ? 
            <>
            <h1>OTP has been sent to your email. </h1>
            <form action={API_URL+"/users/signup"} method="POST" onSubmit={otpformhandler}>
            <label htmlFor="otp">Enter otp</label>
            <input type="text" id="otp" value={otp} onChange={(e)=>setotp(e.target.value)}/>
            <button type="submit">Submit</button>
            </form>
            </>
            :
            <>
            <form action={API_URL+"/users/getotp"} method="POST" onSubmit={formHandler}>
            <label htmlFor="username">Username:</label>
            <input type="text" placeholder="username" id="username" name="username" onChange={handleChange}/>
            <label htmlFor="emailid">College email id:</label>
            <input type="email" name="emailid" placeholder="emailid" id="emailid" onChange={handleChange}/>
            <label htmlFor="mis">Mis:</label>
            <input type="text" placeholder="MIS" id="mis" name="mis" onChange={handleChange}/>
            <label htmlFor="password">Enter password</label>
            <input type="password" id="password" name="password" placeholder="password" onChange={handleChange}/>

            <label htmlFor="cnfpassword">confirm password</label>
            <input type="password" id="cnfpassword" name="cnfpassword" placeholder="confirm password" onChange={handleChange}/>
            <button type="submit">Enter</button>
            </form>
            </>
        }
        </>
    )
    
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const API_URL=import.meta.env.VITE_API_URL

export default function Reportitem(){
    const navigate=useNavigate();
    const {type}=useParams();
    const [image, setImage] = useState(null);
    let [err,seterr]=useState(null);
    let [formdata,setformdata]=useState({name:"",description:"",wherelost:"",type:type,date:"",category:"others"})
    function handletextchange(e){
        setformdata({...formdata,[e.target.name]:e.target.value});
    }
    function handleFileChange(e) {
    setImage(e.target.files[0]); // actual file object
    }
    async function formsubmit(e){
        console.log("formsubmit entered");
        e.preventDefault();
        if (!formdata.date) {
        console.log("form date missing");
        seterr("Please select a date");
        return;
        }
        const newform=new FormData();
        newform.append("name",formdata.name);
        newform.append("description",formdata.description);
        newform.append("wherelost",formdata.wherelost);
        newform.append("type",formdata.type);
        const dateobj=new Date(formdata.date);
        newform.append("whenlost",dateobj.toISOString())
        newform.append("status","open");
        newform.append("category",formdata.category);
        newform.append("image",image);
        console.log("created newform");
        let response=await fetch(API_URL+"/items/",{
            body:newform,
            method:"POST",
            headers:{
                authorization:"Bearer "+localStorage.getItem("token")
            }
        })
        console.log("received response");
        const data=await response.json();
        if(!response.ok){
            seterr(data.message||"upload failed ");
            return;
        }
        alert("item uploaded successfully!");
        navigate("/");
    }
    
    return(
        <div>
            {err ? <p>{err}</p>:<></>}
            <form onSubmit={formsubmit}>
                <label htmlFor="name">Name of item</label>
                <input type="text" id="name" name="name" placeholder="name" onChange={handletextchange} required/>
                <label htmlFor="description">Enter description</label>
                <textarea name="description" id="description" rows="5" cols="15" onChange={handletextchange} required></textarea>
                <label htmlFor="wherelost">Enter where you {type} the item</label>
                <input type="text" name="wherelost" id="wherelost" onChange={handletextchange} required/>
                <label htmlFor="image">Upload image of the {type} item</label>
                <input type="file" id="image" name="image" accept="image/*" onChange={handleFileChange} required/>
                <label htmlFor="date">Enter the date</label>
                <input type="date" name="date" id="date" onChange={handletextchange} required/>
                <label htmlFor="category">Select category</label>
                <select name="category" id="category" value={formdata.category} onChange={handletextchange} required>
                    <option value="electronics">Electronics</option>
                    <option value="idcard">Identity card</option>
                    <option value="books">Books</option>
                    <option value="keys">Keys</option>
                    <option value="bags">Bags</option>
                    <option value="wallet">Wallet</option>
                    <option value="documents">Documents</option>
                    <option value="others">General</option>
                </select>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
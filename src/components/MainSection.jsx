const API_URL=import.meta.env.VITE_API_URL
import { useState ,useEffect} from "react"
import Itemcard from "./Itemcard";
import '../styles/mainsection.css';
export default function MainSection(){
    let [loading,setLoading]=useState(true);
    let [dbitems,setitems]=useState([]);
    let [err,seterr]=useState(null);
    let [showitem,setshowitem]=useState(null);
    let [showall,setshowall]=useState(true);
    let [showlost,setshowlost]=useState(false);
    let [showfound,setshowfound]=useState(false);
    useEffect(()=>{
        async function fetchitems(){
            try{
                let response=await fetch(API_URL+"/items/");
                if(!response.ok){
                    console.log("response not ok ");
                    throw new Error("failed to fetch items from backend");
                }
                const data=await response.json();
                setitems(data);
                setLoading(false);
            } catch(err){
                seterr(err.message);
            }
        }
        fetchitems();
    },[]);
    let myitems;
    function allshow(){
        setshowall(true);
        setshowfound(false);
        setshowlost(false);
    }
    function lostshow(){
        setshowall(false);
        setshowfound(false);
        setshowlost(true);
    }
    function foundshow(){
        setshowall(false);
        setshowfound(true);
        setshowlost(false);
    }
    if(showall) myitems=dbitems.items;
    else if(showfound)myitems=dbitems.items.filter(item=>item.type=='found');
    else myitems=dbitems.items.filter(item=>item.type=='lost');

    if(loading)return <h2>Loading....</h2>
    if(err) return <h2>Error :{err}</h2>
    if (showitem !== null) {
  return (
    <div className="itemdetail_wrapper">
      <div className="itemdetail_container">
        <button className="back_btn" onClick={() => setshowitem(null)}>
          ← Back to Items
        </button>

        <div className="itemdetail_content">
          
          {/* LEFT: IMAGE */}
          <div className="itemdetail_image">
            <img src={showitem.image_url} alt={showitem.name} />
            <span className={`status_badge ${showitem.type}`}>
              {showitem.type}
            </span>
          </div>

          {/* RIGHT: DETAILS */}
          <div className="itemdetail_info">
            <h2>{showitem.name}</h2>

            <p className="meta">
              <strong>Location:</strong> {showitem.location}
            </p>

            <p className="meta">
              <strong>Date:</strong>{" "}
              {new Date(showitem.whenlost).toISOString().slice(0, 10)}
            </p>

            <div className="description_block">
              <h4>Description</h4>
              <p>{showitem.description}</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
    return(
        <div className="mrecent_section">
            <div className="section_title">Recently reported items</div>
            <div className="buttons_div">
            <div className="buttons_group">
                <button className="filter_btn active" onClick={allshow}>All Items</button>
                <button className="filter_btn" onClick={lostshow}>Lost Items</button>
                <button className="filter_btn" onClick={foundshow}>Found Items</button>
            </div>
            </div>
            <div className="items_container">
                {myitems.map(item=><Itemcard item={item} key={item.id} setshowitem={setshowitem}/>)}
            </div>
        
        </div>
    )
}
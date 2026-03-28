export default function Itemcard(props){
    let mydate=props.item.whenlost.split('T')[0];
    function handleclick(){

    }
    return(
<div className="item_card" onClick={()=>props.setshowitem(props.item)}>
  <img src={props.item.image_url} alt={props.item.name} />

  <div className="item_card_body">
    <h3>{props.item.name}</h3>

    <div className="item_meta">
      <span>{props.item.type} at: {props.item.location}</span>
      <span>{mydate}</span>
    </div>
  </div>
</div>
    )
}
//new Date(item.date).toISOString().slice(0,10)
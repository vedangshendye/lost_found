import '../styles/navbar.css';
import logo from '../assets/search_icon.png';

export default function Navbar() {
  console.log("rendering navbar");
  return (
    <div className="navbar">
      <div className="navbar__left">
        <img src={logo} alt="search icon" className="navbar__icon" />
        <h1 className="navbar__title">Lost & Found</h1>
      </div>

      <div className="navbar__right">
        <button className="navbar__btn navbar__btn--signup" onClick={()=>window.location.href="/signup"}>Signup</button>
        <button className="navbar__btn navbar__btn--login" onClick={()=>window.location.href="/login"}>Login</button>
      </div>
    </div>
  );
}

/*Write the css for my navbar component. The app logo and The name of my app(lost and found) should be  */
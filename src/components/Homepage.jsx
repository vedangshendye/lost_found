import '../styles/homepage.css';
import Navbar from './Navbar';
import Herosection from './Herosection';
import MainSection from './MainSection';
export default function Homepage() {
    console.log("rendering homepage");
  return (
    <div className="homepage">
      <div className="homepage__navbar">
        <Navbar />
      </div>

      <div className="homepage__hero">
        <Herosection />
      </div>
      <div className="mainsection">
        <MainSection/>
      </div>
    </div>
  );
}

import gamers from "../../assets/home/iniciobackgnd.png";
// import banner from "../../assets/home/welcomtxtstart.png";
import Countdown from "../Countdown/Countdown.jsx";
// import Timer from "../Timer/Timer.jsx";
import "./Home.css";

function Home() {
  // const target = "2027-01-01T23:59:59";
  return (
    <section className="home-container">
      <img className="gamers-img" src={gamers} alt="Gamers" />

      <div className="banner-container">
        <h1>PRÓXIMAMENTE</h1>
        <Countdown />
        {/* <Timer targetDate={target} /> */}
        {/* <img className="banner-img" src={banner} alt="Banner" /> */}
      </div>
    </section>
  );
}

export default Home;

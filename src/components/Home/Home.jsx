import gamers from "../../assets/home/iniciobackgnd.png";
import banner from "../../assets/home/welcomtxtstart.png";
// import Countdown from "../Countdown/Countdown.jsx";
import "./Home.css";

function Home() {
  return (
    <section className="home-container">
      <img className="gamers-img" src={gamers} alt="Gamers" />

      <div className="banner-container">
        {/* <h1>PRÓXIMAMENTE</h1> */}
        {/* <Countdown /> */}
        <img className="banner-img" src={banner} alt="Banner" />
      </div>
    </section>
  );
}

export default Home;

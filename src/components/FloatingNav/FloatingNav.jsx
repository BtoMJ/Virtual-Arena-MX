import { useState } from "react";
import { IoLogoInstagram } from "react-icons/io5";
import { FaFacebookSquare, FaWhatsapp } from "react-icons/fa";
import { BiSolidMessageDetail } from "react-icons/bi";
import { IoMdInformationCircle } from "react-icons/io";
import { IoLocation } from "react-icons/io5";
import socialicon from "../../assets/home/socialicon.png";
// import bot from "../../assets/home/socialiconbot.png";
import "./FloatingNav.css";

function FloatingNav() {
  const [visible, setVisible] = useState(false);

  const handleShow = () => {
    setVisible((prev) => !prev);
    const nav = document.getElementById("floating-nav-container");
    visible
      ? Object.assign(nav.style, {
          right: "-235px",
          transform: "translateX(0px)",
          transition: "right 1.5s ease-in-out",
        })
      : Object.assign(nav.style, {
          right: "-20px",
          transform: "translateX(0px)",
          transition: "right 1.5s ease-in-out",
        });
  };

  const handleShow2 = () => {
    setVisible((prev) => !prev);
    const nav = document.getElementById("floating-nav-2-container");
    visible
      ? Object.assign(nav.style, {
          right: "-95px",
          transform: "translateX(0px)",
          transition: "right 1s ease-in-out",
        })
      : Object.assign(nav.style, {
          right: "-20px",
          transform: "translateX(0px)",
          transition: "right 1s ease-in-out",
        });
  };

  return (
    <>
      <nav>
        <div
          id="floating-nav-container"
          className="floating-nav-container"
          onClick={handleShow}
        >
          <img className="social-icon" src={socialicon} alt="Social Icon" />
          <a
            className="social-icon-item"
            href="https://www.instagram.com/virtual_arena_mx/?hl=es-la"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLogoInstagram />
          </a>
          <a
            className="social-icon-item"
            href="https://www.facebook.com/virtualarenamx"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookSquare />
          </a>

          <p>@virtual_arena_mx</p>
        </div>
      </nav>
      <nav>
        <div
          id="floating-nav-2-container"
          className="floating-nav-2-container"
          onClick={handleShow2}
        >
          <IoMdInformationCircle className="social-icon-2-item" />
          <a
            href="https://wa.me/5215612446161"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="social-icon-2" />
          </a>
          <a
            className="social-icon-2"
            href="https://maps.app.goo.gl/6DE8unxGFpAiDaHR8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLocation />
          </a>

          {/* <img className="social-icon-img" src={bot} alt="Bot Icon" /> */}
        </div>
      </nav>
    </>
  );
}

export default FloatingNav;

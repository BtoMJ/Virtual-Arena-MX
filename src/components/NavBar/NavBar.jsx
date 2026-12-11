import { useLocation, NavLink } from "react-router";
import { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";

import FloatingNav from "../FloatingNav/FloatingNav";
import logo from "../../assets/home/logovamx.png";
import logobg from "../../assets/home/logo-bg.png";
import logobackpattern from "../../assets/home/logobackpattern.png";

import "./NavBar.css";

function NavBar() {
  const [hiddenMenu, SetHiddenMenu] = useState(false);
  const location = useLocation();
  const anchoViewport = window.innerWidth;

  console.log(location);

  return (
    <>
      {anchoViewport > 1033 ? (
        <nav className="nav-container">
          <div
            className={
              location.pathname === "/" ? "nav-logo-container" : "invisible"
            }
          >
            <NavLink to="/" end>
              <img className="nav-logo" src={logo} alt="Logo" />
            </NavLink>

            <img className="nav-logo-bg" src={logobg} alt="Logo Background" />
            <img
              className="nav-logo-bg-pattern"
              src={logobackpattern}
              alt="Logo Background Pattern"
            />
          </div>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                className={location === "/nosotros" ? "active" : ""}
                to="/nosotros"
                end
              >
                Nosotros
              </NavLink>
            </li>
            <li>
              <NavLink to="/servicios" end>
                Servicios
              </NavLink>
            </li>
            <li>
              <NavLink to="/alianzas" end>
                Alianzas
              </NavLink>
            </li>
            {/* <li>
          <NavLink to="/contacto" end>
            Contacto
          </NavLink>
        </li> */}
          </ul>
          <FloatingNav />
        </nav>
      ) : (
        <nav className="nav-mobile-container">
          <div
            className={
              location.pathname === "/"
                ? "nav-logo-mobile-container"
                : "invisible"
            }
          >
            <NavLink to="/" end onClick={() => SetHiddenMenu((prev) => !prev)}>
              <img className="nav-logo-mobile" src={logo} alt="Logo" />
            </NavLink>

            <img
              className="nav-logo-bg-mobile"
              src={logobg}
              alt="Logo Background"
            />
            <img
              className="nav-logo-bg-pattern-mobile"
              src={logobackpattern}
              alt="Logo Background Pattern"
            />
          </div>
          <div
            className="menu-mobile"
            onClick={() => SetHiddenMenu((prev) => !prev)}
          >
            <MdMenu className="icon-menu-mobile" />
          </div>
        </nav>
      )}
      <div className={hiddenMenu === true ? "modal" : "invisible"}>
        <div className="close-container">
          <MdClose
            className="icon-close"
            onClick={() => SetHiddenMenu((prev) => !prev)}
          />
        </div>
        <ul className="nav-links-mobile">
          <li>
            <NavLink to="/" end onClick={() => SetHiddenMenu((prev) => !prev)}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              className={location === "/nosotros" ? "active" : ""}
              to="/nosotros"
              end
              onClick={() => SetHiddenMenu((prev) => !prev)}
            >
              Nosotros
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/servicios"
              end
              onClick={() => SetHiddenMenu((prev) => !prev)}
            >
              Servicios
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/alianzas"
              end
              onClick={() => SetHiddenMenu((prev) => !prev)}
            >
              Alianzas
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

export default NavBar;

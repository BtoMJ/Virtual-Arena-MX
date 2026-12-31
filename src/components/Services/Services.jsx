import bot from "../../assets/services/socialiconbot.png";
import "./Services.css";

function Services() {
  const sendToWhatsapp = () => {
    const message = "Más información por favor";

    const phone = "5214761037311";

    const urlWhatsApp = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(urlWhatsApp, "_blank");
  };
  return (
    <section>
      <div className="services-container">
        <h2>SERVICIOS</h2>

        <div className="services-list">
          <div className="service-item">
            <div className="service-title">
              <h3>VR</h3>
              <h4>Realidad Virtual</h4>
            </div>
            <p className="service-description">
              Ven ... ponte las gafas y olvida la realidad!!
            </p>
            <a
              className="wp-link"
              onClick={sendToWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              + info <img className="img-more-info" src={bot} alt="bot" />
            </a>
          </div>

          <div className="service-item">
            <div className="service-title">
              <h3>Activaciones</h3>
            </div>
            <p className="service-description">
              Activaciones inolvidables para tu marca.
            </p>
            <a
              className="wp-link"
              onClick={sendToWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              + info <img className="img-more-info" src={bot} alt="bot" />
            </a>
          </div>

          <div className="service-item">
            <div className="service-title">
              <h3>Diseño VR xr</h3>
            </div>
            <p className="service-description">
              Arquitectos de Realidades Extendidas (XR)
            </p>
            <a
              className="wp-link"
              onClick={sendToWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              + info <img className="img-more-info" src={bot} alt="bot" />
            </a>
          </div>

          <div className="service-item">
            <div className="service-title">
              <h3>Capacitación</h3>
              <h4>Realidad Virtual</h4>
            </div>
            <p className="service-description">Capacitaciones en VR xr</p>
            <a
              className="wp-link"
              onClick={sendToWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              + info <img className="img-more-info" src={bot} alt="bot" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;

import { useState, useEffect } from "react";
import "./Timer.css";

// Subcomponente para cada círculo con puntos
const CircleTimer = ({ value, max, label }) => {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const totalDots = 60; // 60 puntos alrededor del círculo

  // Calculamos el espacio entre cada punto para tener exactamente 60
  const step = circumference / totalDots;
  const dotSize = 2.2; // Tamaño de cada punto
  const dashArray = `${dotSize} ${step - dotSize}`;

  // Calculamos cuántos puntos deben iluminarse según el valor actual
  const progress = Math.min(Math.max(value / max, 0), 1);
  const activeDots = Math.round(progress * totalDots);

  // Cuánta longitud del círculo debe quedar oculta en la capa activa
  const strokeDashoffset = circumference - activeDots * step;

  // Formatear número a dos dígitos (ej. 5 -> "05")
  const formattedValue = String(value).padStart(2, "0");

  return (
    <div className="timer-item">
      <div className="circle-wrapper">
        <svg width="140" height="140" viewBox="0 0 140 140">
          {/* Anillo de fondo (puntos tenues) */}
          {/* <circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="3.5"
            strokeDasharray={dashArray}
            strokeLinecap="round"
          /> */}

          {/* Anillo activo (puntos blancos brillantes) */}
          <circle
            className="progress-ring"
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="#ffffff"
            strokeWidth="3.8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              // Truco para enmascarar y mantener los puntos individuales separados
              maskImage: `radial-gradient(circle, white 100%, transparent 100%)`,
            }}
          />
        </svg>

        {/* Truco visual: superponemos los puntos activos usando el mismo dashArray */}
        <svg
          className="active-dots-svg"
          width="140"
          height="140"
          viewBox="0 0 140 140"
        >
          <defs>
            <mask id={`mask-${label}`}>
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="transparent"
                stroke="white"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 70 70)"
              />
            </mask>
          </defs>
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="#ffffff"
            strokeWidth="4"
            strokeDasharray={dashArray}
            strokeLinecap="round"
            mask={`url(#mask-${label})`}
          />
        </svg>

        <span className="timer-number">{formattedValue}</span>
      </div>
      <span className="timer-label">{label}</span>
    </div>
  );
};

export default function Timer({ targetDate }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-container">
      {/* <h2 className="countdown-title">Countdown timer</h2> */}
      <div className="timers-grid">
        {/* Ajusta "max" en Days según la duración total de tu evento (ej. 30 días) */}
        <CircleTimer value={timeLeft.days} max={30} label="Días" />
        <CircleTimer value={timeLeft.hours} max={24} label="Horas" />
        <CircleTimer value={timeLeft.minutes} max={60} label="Minutos" />
        <CircleTimer value={timeLeft.seconds} max={60} label="Segundos" />
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { ClockProps } from '../types/clock.types';
import '../styles/clocks.css';

const WorldClock: React.FC<ClockProps> = ({ clock, onRemove }) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const getCityTime = (): Date => {
    const now = currentTime;
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + clock.timezone * 3600000);
  };

  const cityTime = getCityTime();

  // Цифровой формат
  const digitalTime = cityTime.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  // Для стрелочных часов
  const getHandAngles = () => {
    const hours = cityTime.getHours() % 12;
    const minutes = cityTime.getMinutes();
    const seconds = cityTime.getSeconds();

    const secondAngle = seconds * 6; // 360° / 60 = 6° per second
    const minuteAngle = minutes * 6 + seconds * 0.1; // 6° per minute + 0.1° per second
    const hourAngle = hours * 30 + minutes * 0.5; // 30° per hour + 0.5° per minute

    return { hourAngle, minuteAngle, secondAngle };
  };

  const { hourAngle, minuteAngle, secondAngle } = getHandAngles();

  return (
    <div className="world-clock">
      <div className="clock-header">
        <h3>{clock.city}</h3>
        <span className="timezone">UTC{clock.timezone >= 0 ? '+' : ''}{clock.timezone}</span>
        <button onClick={() => onRemove(clock.id)} className="remove-btn" aria-label="Удалить">
          ×
        </button>
      </div>
      
      <div className="clock-display">
        {/* Цифровые часы */}
        <div className="digital-clock">
          {digitalTime}
        </div>
        
        {/* Стрелочные часы (опционально) */}
        <div className="analog-clock">
          <div className="clock-face">
            <div className="hand hour-hand" style={{ transform: `rotate(${hourAngle}deg)` }} />
            <div className="hand minute-hand" style={{ transform: `rotate(${minuteAngle}deg)` }} />
            <div className="hand second-hand" style={{ transform: `rotate(${secondAngle}deg)` }} />
            <div className="center-dot"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorldClock;
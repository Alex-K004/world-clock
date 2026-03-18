import React, { useState, ChangeEvent, FormEvent } from 'react';

interface WorldClockFormProps {
  onAdd: (city: string, timezone: number) => void;
}

const WorldClockForm: React.FC<WorldClockFormProps> = ({ onAdd }) => {
  const [city, setCity] = useState<string>('');
  const [timezone, setTimezone] = useState<number>(0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (city.trim() && !isNaN(timezone)) {
      onAdd(city.trim(), timezone);
      setCity('');
      setTimezone(0);
    }
  };

  const handleCityChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  const handleTimezoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTimezone(parseFloat(e.target.value) || 0);
  };

  return (
    <form onSubmit={handleSubmit} className="clock-form">
      <h2>Добавить часы</h2>
      <div className="form-group">
        <input
          type="text"
          value={city}
          onChange={handleCityChange}
          placeholder="Название города"
          required
        />
      </div>
      <div className="form-group">
        <input
          type="number"
          value={timezone}
          onChange={handleTimezoneChange}
          placeholder="Смещение от UTC (часы)"
          step="0.5"
          required
        />
      </div>
      <button type="submit">Добавить</button>
    </form>
  );
};

export default WorldClockForm;
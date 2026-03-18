import React, { useState } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import { ClockData } from './types/clock.types';
import './App.css';

function App() {
  const [clocks, setClocks] = useState<ClockData[]>([
    { id: '1', city: 'Moscow', timezone: 3 },
    { id: '2', city: 'London', timezone: 0 },
  ]);

  const addClock = (city: string, timezone: number) => {
    const newClock: ClockData = {
      id: Date.now().toString(),
      city,
      timezone,
    };
    setClocks([...clocks, newClock]);
  };

  const removeClock = (id: string) => {
    setClocks(clocks.filter(clock => clock.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Мировые часы</h1>
      </header>
      
      <main className="app-main">
        <WorldClockForm onAdd={addClock} />
        <WorldClockList clocks={clocks} onRemoveClock={removeClock} />
      </main>
      
      <footer className="app-footer">
        <p>Часы обновляются каждую секунду</p>
      </footer>
    </div>
  );
}

export default App;
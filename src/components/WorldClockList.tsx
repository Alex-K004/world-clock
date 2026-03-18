import React from 'react';
import { ClockData } from '../types/clock.types';
import WorldClock from './WorldClock';

interface WorldClockListProps {
  clocks: ClockData[];
  onRemoveClock: (id: string) => void;
}

const WorldClockList: React.FC<WorldClockListProps> = ({ clocks, onRemoveClock }) => {
  if (clocks.length === 0) {
    return (
      <div className="empty-state">
        <p>Нет добавленных часов. Добавьте первые часы!</p>
      </div>
    );
  }

  return (
    <div className="clocks-grid">
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          clock={clock}
          onRemove={onRemoveClock}
        />
      ))}
    </div>
  );
};

export default WorldClockList;
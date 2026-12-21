import React from 'react';

const ITEMS = ['Minecraft', 'Sci-fi movies', 'Space stuff', 'Afternoons'];

export default function LifeOutsideTerminal() {
  return (
    <ul className="life-list" aria-label="Life outside terminal">
      {ITEMS.map((item) => (
        <li key={item} className="life-list-item">
          {item}
        </li>
      ))}
    </ul>
  );
}

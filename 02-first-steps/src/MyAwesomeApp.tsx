import type { CSSProperties } from 'react';

const FIRST_NAME = 'Fernando';
const LAST_NAME = 'Corrales';

const FAVORITE_GAMES = [
  'The Legend of Zelda: Breath of the Wild',
  'Minecraft',
  'Super Mario Odyssey',
  'Fortnite',
  'Hollow Knight',
];
const ADDRESS = {
  zipCode: 11000,
  city: 'CDMX',
};

const myStyles: CSSProperties = {
  background: 'cyan',
  borderRadius: 20,
  padding: '20px',
  margin: '10px',
};

export function MyAwesomeApp() {
  return (
    <div>
      <h1>{FIRST_NAME}</h1>
      <h3>{LAST_NAME}</h3>

      <p style={myStyles}>{JSON.stringify(ADDRESS)}</p>

      <h4>Juegos favoritos:</h4>

      <ul>
        {FAVORITE_GAMES.map((game, idx) => (
          <li key={idx}>{game}</li>
        ))}
      </ul>
    </div>
  );
}

import type { Gif } from '../interfaces/gif.interface';

interface Props {
  gifs: Gif[];
}

export const GifList = ({ gifs }: Props) => {
  return (
    <div>
      {gifs.map((gif) => (
        <div key={gif.id} className="gif-card">
          <img src={gif.url} alt={gif.title} />
          <h3>{gif.title}</h3>
          <p style={{ fontSize: '12px' }}>
            {gif.width} x {gif.height} (1.5MB)
          </p>
        </div>
      ))}
    </div>
  );
};

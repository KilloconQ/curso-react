import { useState } from 'react';

import './ItemCounter.css';

interface Props {
  name: string;
  quantity?: number;
}

export const ItemCounter = ({ name, quantity }: Props) => {
  const [count, setCount] = useState(quantity ?? 0);

  const handleSubstrack = () => {
    if (count === 0) return;

    if (quantity) {
      setCount(count - 1);
    }
  };

  const handleAdd = () => {
    setCount(count + 1);
  };

  return (
    <section className="item-row">
      <span className="item-width">{name}</span>

      <button onClick={handleSubstrack}>-1</button>
      <span>{count}</span>
      <button onClick={handleAdd}>+1</button>
    </section>
  );
};

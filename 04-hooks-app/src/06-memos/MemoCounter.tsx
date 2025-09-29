import { useCounter } from '@/hooks/useCounter';

const heavyStuff = (iterationNumber: number) => {
  console.log('heavyStuff startd');

  for (let index = 0; index < iterationNumber; index++) {
    console.log('vamos...');
  }

  console.timeEnd('heavyStuff started');
  return `${iterationNumber} iteraciones`;
};

export const MemoCounter = () => {
  const { counter, increment } = useCounter(40_000);

  const value = heavyStuff(counter);

  return (
    <div className="bg-gradient flex flex-col gap-4">
      <h1>Memo - useMemo</h1>

      <h6>Counter: {counter}</h6>
      <button
        onClick={increment}
        className="bg-blue-500 cursor-pointer rounded-md px-4 py-2"
      >
        +1
      </button>
    </div>
  );
};

import { useState } from "react";

// interface Props

export const useCounter = (initialValue = 10) => {
  const [counter, setCounter] = useState<number>(initialValue);

  const handleAdd = () => {
    setCounter(counter + 1);
  };

  const handleSubstract = () => {
    setCounter((prevState) => prevState - 1);
  };

  const handleReset = () => {
    setCounter(initialValue);
  };

  return {
    // Properties
    counter,
    //Methods / Actions
    handleAdd,
    handleSubstract,
    handleReset,
  };
};

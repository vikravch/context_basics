import React from "react";
import { useAppContext } from "../context";

export const Navigation: React.FC = () => {
  const { updateRandomNumber, clearRandomNumber } = useAppContext();
  return (
    <nav>
      <button onClick={() => updateRandomNumber()}>Generate new number</button>
      <button onClick={() => clearRandomNumber()}>Set value to 0</button>
    </nav>
  );
};

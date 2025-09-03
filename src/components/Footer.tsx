import React from "react";
import { useAppContext } from "../context";

export const Footer: React.FC = () => {
  const { generateCounter, clearGenerateCounter } = useAppContext();

  return (
    <footer>
      <p>Generated {generateCounter} times</p>
      <button onClick={() => clearGenerateCounter()}>Clear counter</button>
    </footer>
  );
};

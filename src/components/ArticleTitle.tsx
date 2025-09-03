import React from "react";
import { useAppContext } from "../context";

export const ArticleTitle: React.FC = () => {
  const { randomNumber } = useAppContext();

  return <h2>Random number: {randomNumber}</h2>;
};

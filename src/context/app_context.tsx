import { createContext, useContext } from "react";

const initValue = {
  randomNumber: 0,
  generateCounter: 0,
  updateRandomNumber: () => {},
  clearRandomNumber: () => {},
  clearGenerateCounter: () => {},
};

export const AppContext = createContext(initValue);

export const useAppContext = () => useContext(AppContext);

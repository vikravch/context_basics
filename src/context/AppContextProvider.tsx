import { useState, type PropsWithChildren } from "react";
import { AppContext } from "./app_context";

export const AppContextProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const [randomNumber, setRandomNumber] = useState<number>(0);
  const [generateCounter, setGenerateCounter] = useState<number>(0);

  const updateRandomNumber = () => {
    setRandomNumber(Math.round(Math.random() * 1000));
    setGenerateCounter((oldValue) => oldValue + 1);
  };
  const clearRandomNumber = () => {
    setRandomNumber(0);
  };
  const clearGenerateCounter = () => {
    setGenerateCounter(0);
  };

  return (
    <AppContext.Provider
      value={{
        randomNumber,
        generateCounter,
        updateRandomNumber,
        clearRandomNumber,
        clearGenerateCounter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

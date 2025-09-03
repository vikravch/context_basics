import React, { type PropsWithChildren } from "react";

export const Article: React.FC<PropsWithChildren> = ({ children }) => {
  return <article>{children}</article>;
};

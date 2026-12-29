import { useState } from "react";

export const useTheme = () => {
  const [isLight, setLight] = useState(false);
  const toggleTheme = () => {
    setLight(!isLight);
  };

  return { isLight,  toggleTheme };
};

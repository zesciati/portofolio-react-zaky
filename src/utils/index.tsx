import {createContext, useContext, useState, type ReactNode } from "react";

/*
  toggleTheme: ()=> void;
1. what is  void?
2. createContext
*/
interface ThemeContextValue {
  isLight: boolean;
  toggleTheme: ()=> void;
}

const ThemeContext =createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: ReactNode}){
  const [isLight, setLight] = useState(false);
  const toggleTheme = () => setLight((prev) => !prev);

  return(

  )
}

export const useTheme = () => {
  const [isLight, setLight] = useState(false);
  const toggleTheme = () => {
    setLight(!isLight);
  };

  return { isLight,  toggleTheme };
};

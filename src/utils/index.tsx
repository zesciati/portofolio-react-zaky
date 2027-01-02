import { createContext, useContext, useState, type ReactNode } from "react";

/*
  toggleTheme: ()=> void;
1. what is  void?
2. createContext?
3. useContext?
4. Penjelasan createcontect dan usecontext sama saja
5. ThemeContext.provider? 
*/
interface ThemeContextValue {
  isLight: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isLight, setLight] = useState(false);
  const toggleTheme = () => setLight((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isLight, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context ;
};

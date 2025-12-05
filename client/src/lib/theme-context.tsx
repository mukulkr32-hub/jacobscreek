import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Theme = "premium" | "fun";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("premium");

  // Persist theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("maeri-theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    // Apply theme class to body/html
    document.documentElement.classList.remove("theme-premium", "theme-fun");
    document.documentElement.classList.add(`theme-${theme}`);
    localStorage.setItem("maeri-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "premium" ? "fun" : "premium");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

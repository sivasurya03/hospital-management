import { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {/* 👇 THIS IS IMPORTANT */}
      <div className={darkMode ? "dark" : "light"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
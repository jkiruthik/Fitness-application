import React, { createContext, useContext } from "react";

const themes = {
  light: { appBackground: "#F6F8FC", surface: "#FFFFFF", text: "#162033", muted: "#596276", subtle: "#697386", border: "#E7EAF0", track: "#E8EDF7", primary: "#216EFD", primarySoft: "#E9F0FF", success: "#07835E", warning: "#8A5A00", shadow: "#25324A" },
  dark: { appBackground: "#101522", surface: "#1B2333", text: "#F4F7FF", muted: "#B4C0D3", subtle: "#95A2B6", border: "#303B50", track: "#303B50", primary: "#7EAEFF", primarySoft: "#1C345C", success: "#4DD1A8", warning: "#F4C76D", shadow: "#000000" },
};

const ThemeContext = createContext({ colors: themes.light, isDark: false });
export function ThemeProvider({ isDark, children }) { return <ThemeContext.Provider value={{ colors: isDark ? themes.dark : themes.light, isDark }}>{children}</ThemeContext.Provider>; }
export function useTheme() { return useContext(ThemeContext); }

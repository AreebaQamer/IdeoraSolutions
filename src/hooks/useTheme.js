import { useState, useEffect } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState("dark");
  const [systemTheme, setSystemTheme] = useState("dark");
  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const update = () => setSystemTheme(mq.matches ? "light" : "dark");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return { theme, setTheme, resolvedTheme };
}

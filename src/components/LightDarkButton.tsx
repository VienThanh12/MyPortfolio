"use client";

import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

export default function LightDarkButton() {
  const [isDark, setIsDark] = useState(false); // default state

  const toggleDarkMode = () => {
    if (isDark) {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'disabled');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'enabled');
    }
  };

  // layout.tsx has already applied the theme; match the icon to it
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={toggleDarkMode}
      className="flex h-10 w-10 items-center justify-center transition-colors hover:text-accent"
    >
      {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
}

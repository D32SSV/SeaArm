import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../redux/slice/themeSlice";

export default function ThemeToggler() {
  const isDark = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <button onClick={() => dispatch(toggleTheme())} className="flex gap-2 cursor-pointer">
      <img
        src={isDark ? "/icons/sun.png" : "/icons/moon.png"}
        className="w-6"
      />
      {!isDark ? "Dark" : "Light"}
    </button>
  );
}

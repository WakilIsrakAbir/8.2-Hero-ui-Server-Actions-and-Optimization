"use client";
import { Sun, Moon } from "@gravity-ui/icons";
import { Switch } from "@heroui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-[31px] w-[51px]"></div>; // Placeholder to avoid layout shift
  }

  const isDark = theme === "dark" || resolvedTheme === "dark";

  return (
    <div>
      <Switch
        isSelected={isDark}
        onChange={(isSelected) => setTheme(isSelected ? "dark" : "light")}
      >
        <Switch.Content>
          <Switch.Control
            className={`h-[31px] w-[51px] bg-blue-500 ${isDark ? "bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.5)]" : ""}`}
          >
            <Switch.Thumb
              className={`size-[27px] bg-white shadow-sm ${isDark ? "ms-[22px] shadow-lg" : ""}`}
            >
              <Switch.Icon>
                {isDark ? (
                  <Moon className="size-4 text-blue-600" />
                ) : (
                  <Sun className="size-4 text-cyan-600" />
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </Switch.Content>
      </Switch>
    </div>
  );
};

export default ThemeToggle;

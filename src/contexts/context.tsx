import {
  createContext,
  ReactNode,
  useCallback,
  useMemo,
  useState,
} from "react";

export type GlobalContextType = {
  user: string | null;
  // setUser: (user: string | null) => void;
  logout: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
};
export const GlobalContext = createContext<GlobalContextType | null>(null);

export default function GlobalProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
    } else setTheme("dark");
  };
  const logout = useCallback(() => setUser(null), []);
  const value = useMemo<GlobalContextType | null>(
    () => ({ user, logout, theme, toggleTheme }),
    [user, logout, theme],
  );
  // const value = { user, logout, theme, toggleTheme };

  return <GlobalContext value={value}>{children}</GlobalContext>;
}

import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../features/ui/uiSlice";

export default function ThemeToggle({ data }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  return (
    <button
      className="h-full aspect-square inline-flex items-center justify-center border border-transparent bg-black text-xs text-white transition-colors hover:border-primary hover:text-primary cursor-pointer"
      type="button"
      onClick={() => dispatch(toggleTheme())}
      aria-label={theme === 'dark' ? data.switchToLight : data.switchToDark}
      title={theme === 'dark' ? data.lightMode : data.darkMode}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

import { Home, ListTodo, Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/Kinetiq_logo.png";
import { useTheme } from "../../contexts/useTheme";

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
  const navItems = [
    { label: "Dashboard", icon: Home, to: "/", end: true },
    { label: "Tasks", icon: ListTodo, to: "/tasks", end: false },
  ];

  return (
    <>
      <aside className="sticky top-0 hidden h-screen overflow-hidden border-r border-border/70 bg-sidebar md:flex md:flex-col md:p-4 xl:p-5">
        <div className="relative z-10 flex h-14 items-center justify-center gap-3 xl:justify-start">
          <img
            src={logo}
            alt="Kinetiq"
            className="h-10 w-10 shrink-0 scale-[400%] rounded-lg object-contain"
          />
          <div className="hidden min-w-0 xl:block">
            <p className="whitespace-nowrap text-lg font-bold leading-tight">
              inetiq
            </p>
            <p className="mt-1 whitespace-nowrap text-[10px] leading-none text-text-secondary">
              Plan · Focus · Achieve
            </p>
          </div>
        </div>

        <nav
          className="relative z-10 mt-8 space-y-2"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex h-12 w-full items-center justify-center rounded-lg text-sm transition-all duration-300 xl:justify-start xl:px-3 ${
                    isActive
                      ? "bg-primary text-white"
                      : isLight
                        ? "text-text-secondary hover:bg-[#e2e8f0] hover:text-[#0f172a]"
                        : "text-text-secondary hover:bg-surface-hover"
                  }`
                }
              >
                <Icon size={18} />
                <span className="hidden xl:ml-3 xl:block">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="relative z-10 mt-auto">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isLight ? "Aktifkan Dark Mode" : "Aktifkan Light Mode"
            }
            aria-pressed={isLight}
            className="flex h-12 w-full cursor-pointer items-center justify-center rounded-lg border border-border/50 text-sm text-text-secondary transition-all duration-300 hover:bg-surface-hover xl:justify-between xl:px-3"
          >
            <div className="flex items-center gap-2">
              {isLight ? (
                <Moon size={17} className="text-text-secondary" />
              ) : (
                <Sun size={17} className="text-text-secondary" />
              )}
              <span className="hidden xl:inline">
                {isLight ? "Dark Mode" : "Light Mode"}
              </span>
            </div>
            <div
              className={`hidden h-5 w-9 rounded-full p-1 transition-colors duration-300 xl:block ${
                isLight ? "bg-primary" : "bg-border"
              }`}
            >
              <span
                className={`block h-3 w-3 rounded-full bg-white transition-transform duration-300 ${
                  isLight ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </div>
          </button>
          <p className="hidden pt-4 text-xs text-text-muted xl:block">v2.1</p>
        </div>

        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-44 w-full opacity-10"
          viewBox="0 0 188 176"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-30 86C18 38 56 38 92 74C128 110 160 112 218 54V176H-30V86Z"
            fill="#3B6DF6"
          />
          <path
            d="M-20 128C26 92 58 92 96 124C134 156 166 154 208 118"
            stroke="#3B6DF6"
            strokeWidth="20"
            strokeLinecap="round"
          />
        </svg>
      </aside>

      <nav
        className="fixed right-0 bottom-0 left-0 z-50 grid h-[calc(4rem+env(safe-area-inset-bottom))] grid-cols-3 border-t border-border bg-sidebar px-4 pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[10px] ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isLight ? "Aktifkan Dark Mode" : "Aktifkan Light Mode"}
          className="flex cursor-pointer flex-col items-center justify-center gap-1 text-[10px] text-text-secondary"
        >
          {isLight ? <Moon size={20} /> : <Sun size={20} />}
          <span>{isLight ? "Dark Mode" : "Light Mode"}</span>
        </button>
      </nav>
    </>
  );
}

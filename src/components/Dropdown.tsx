import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type DropdownOption<T extends string = string> = {
  label: string;
  selectedLabel?: string;
  value: T;
  dotClassName?: string;
};

type DropdownProps<T extends string> = {
  options: DropdownOption<T>[];
  defaultValue: T;
  ariaLabel: string;
  label?: string;
  className?: string;
  compact?: boolean;
  value?: T;
  onValueChange?: (value: T) => void;
};

export default function Dropdown<T extends string>({
  options,
  defaultValue,
  ariaLabel,
  label,
  className = "",
  compact = false,
  value,
  onValueChange,
}: DropdownProps<T>) {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentValue = value ?? selectedValue;
  const selectedOption = options.find(
    (option) => option.value === currentValue,
  );

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={`flex w-full items-center gap-2 rounded-control border border-border/50 bg-input px-3 text-xs text-text-secondary transition-all duration-300 hover:border-primary/50 ${
          compact ? "h-9" : "h-12"
        }`}
      >
        {label && <span className="shrink-0">{label}</span>}
        <span className="flex min-w-fit flex-1 items-center gap-1.5 font-medium text-text-primary">
          {selectedOption?.dotClassName && (
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${selectedOption.dotClassName}`}
            />
          )}
          <span className="whitespace-nowrap">
            {selectedOption?.selectedLabel ??
              selectedOption?.label ??
              currentValue}
          </span>
        </span>
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="dropdown-menu-enter absolute top-full right-0 z-50 mt-2 max-h-64 max-w-[calc(100vw-2rem)] min-w-full overflow-y-auto rounded-xl border border-border bg-surface p-1.5 shadow-xl shadow-black/30"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={currentValue === option.value}
              onClick={() => {
                setSelectedValue(option.value);
                onValueChange?.(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs whitespace-nowrap transition-colors duration-200 hover:bg-surface-hover ${
                currentValue === option.value
                  ? "text-text-primary"
                  : "text-text-secondary"
              }`}
            >
              {option.dotClassName && (
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${option.dotClassName}`}
                />
              )}
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

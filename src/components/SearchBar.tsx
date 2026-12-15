import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTodos } from "../contexts/useTodos";

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useTodos();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="relative flex w-full items-center md:w-60"
    >
      <input
        ref={inputRef}
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="h-10 w-full items-center rounded-control border border-border/50 bg-surface px-8 text-text-secondary transition-all duration-300 hover:border-primary/50"
        placeholder="Cari tugas... (Ctrl + K)"
      />
      <button
        className="absolute h-10 cursor-pointer rounded-s-control px-2"
        type="submit"
        aria-label="Cari tugas"
      >
        <Search size={17} />
      </button>
    </form>
  );
}

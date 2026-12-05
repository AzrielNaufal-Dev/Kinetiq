import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <form method="get" className="flex relative items-center">
      <input
        className="h-10 w-60 items-center rounded-control border border-border/50 bg-surface px-8 text-text-secondary transition-all duration-300 hover:border-primary/50"
        placeholder="Cari tugas... (Ctrl + K)"
      />
      <button className="absolute cursor-pointer h-10 px-2 rounded-s-control" type="submit">
        <Search size={17}/>
      </button>
    </form>
  );
}

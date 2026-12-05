import profile from "../assets/profil.jpeg";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Task Dashboard</h1>
        <p className="mt-1 text-sm text-text-muted sm:text-base">Kelola tugasmu dengan lebih produktif</p>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <SearchBar />
        <img src={profile} alt="Profile" className="h-10 w-10 rounded-full border border-border object-cover" />
      </div>
    </header>
  );
}

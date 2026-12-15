import profile from "../../assets/profil.jpeg";
import SearchBar from "../SearchBar";

type HeaderProps = {
  title: string;
  subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
          {title}
        </h1>
        <p className="mt-1 text-sm text-text-muted sm:text-base">{subtitle}</p>
      </div>

      <div className="flex w-full items-center gap-3 md:w-auto">
        <SearchBar />
        <img
          src={profile}
          alt="Profile"
          className="hidden h-10 w-10 rounded-full border border-border object-cover md:block"
        />
      </div>
    </header>
  );
}

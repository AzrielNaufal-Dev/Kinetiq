import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-background text-text-primary md:grid md:grid-cols-[80px_minmax(0,1fr)] xl:grid-cols-[188px_minmax(0,1fr)]">
      <Sidebar />
      <main className="min-w-0 px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 md:pb-8 lg:px-8 xl:px-8">
        <Outlet />
      </main>
    </div>
  );
}

import Dropdown, { type DropdownOption } from "./Dropdown";

const sortOptions: DropdownOption[] = [
  { label: "Newest", value: "Newest" },
  { label: "Oldest", value: "Oldest" },
  { label: "Priority: High - Low", value: "Priority: High - Low" },
  { label: "Priority: Low - High", value: "Priority: Low - High" },
  { label: "Title: A - Z", value: "Title: A - Z" },
  { label: "Title: Z - A", value: "Title: Z - A" },
];

export default function TaskFilter() {
  const filters = [
    { label: "All", count: 8, active: true },
    { label: "Active", count: 5, active: false },
    { label: "Completed", count: 3, active: false },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1 rounded-xl border border-border/40 bg-surface p-1.5">
        {filters.map((filter) => (
          <div
            key={filter.label}
            className={`flex h-9 items-center gap-2 rounded-[9px] text-sm transition-all duration-300 ${
              filter.active ? "bg-primary font-semibold text-white" : "text-text-secondary hover:bg-surface-hover"
            }`}
          >
            <button className="cursor-pointer flex gap-2 px-3 py-1">
              {filter.label}
              <span>{filter.count}</span>  
            </button>
          </div>
        ))}
      </div>

      <div className="flex h-10 items-center gap-2 text-xs text-text-secondary">
        <span>Sort by:</span>
        <Dropdown
          ariaLabel="Urutkan tugas"
          options={sortOptions}
          defaultValue="Newest"
          compact
          className="w-[min(170px,calc(100vw-8rem))]"
        />
      </div>
    </div>
  );
}

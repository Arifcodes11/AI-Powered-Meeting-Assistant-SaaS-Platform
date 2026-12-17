import { Input } from "@/components/ui/input";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { SearchIcon }  from "lucide-react";

export const MeetingsSearchFilter = () => {
  const [filters, setFilters] = useMeetingsFilters();

  return (
    <div className="relative">
      <Input
        placeholder="Filter by name"
        className="h-10 w-[220px] rounded-full border-0 bg-emerald-50/80 pl-10 shadow-none ring-1 ring-transparent transition-all placeholder:text-muted-foreground/70 focus-visible:bg-white focus-visible:ring-emerald-500/40 dark:bg-white/5 dark:focus-visible:bg-card"
        value={filters.search}
        onChange={e => setFilters({ search: e.target.value })}
      />
      <SearchIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600"/>
    </div>
  );
};

import { Button } from "@/components/ui/button";

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const DataPagination = ({ page, totalPages, onPageChange }: Props) => {
  return (
    <div className="flex items-center justify-between px-1">
      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-emerald-900/5 dark:bg-card">
        Page <span className="font-semibold text-emerald-800 dark:text-emerald-300">{page}</span> of {totalPages || 1}
      </span>
      <div className="flex items-center justify-end gap-2">
        <Button
          disabled={page === 1}
          variant="outline"
          size="sm"
          className="h-9 rounded-full border-emerald-900/10 bg-white/80 px-4 shadow-sm transition-all hover:bg-emerald-50 hover:text-emerald-900 disabled:opacity-40 dark:bg-card dark:hover:bg-accent"
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          Previous
        </Button>
        <Button
          disabled={page === totalPages || totalPages === 0}
          variant="outline"
          size="sm"
          className="h-9 rounded-full border-emerald-900/10 bg-white/80 px-4 shadow-sm transition-all hover:bg-emerald-50 hover:text-emerald-900 disabled:opacity-40 dark:bg-card dark:hover:bg-accent"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        >
          Next
        </Button>
      </div>
    </div>
  );
};
